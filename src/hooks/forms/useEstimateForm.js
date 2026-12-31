import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { jobTypes } from '../../constants/requests/RequestConstants';
import { buildEstimateRequest } from '../../utils/requests/RequestEmailUtility';

// In the order the form shows them, so the first mistake is the first one down the page.
const empty = { job: '', name: '', phone: '', email: '', address: '', details: '' };

const neverChanges = () => () => {};
const inBrowser = () => true;
const inBuiltPage = () => false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const read = (form) => ({ ...empty, ...Object.fromEntries(new FormData(form)) });

function check(values) {
  const errors = {};
  if (!values.job) errors.job = 'Pick the kind of work you need.';
  if (!values.name.trim()) errors.name = 'Add your name.';
  if (!values.phone.trim() && !values.email.trim()) {
    errors.phone = 'Add a phone number or an email so we can reach you.';
  }
  if (values.email.trim() && !EMAIL.test(values.email.trim())) {
    errors.email = 'This email is missing an @ or a domain.';
  }
  if (!values.address.trim()) errors.address = 'Add the address or the city of the job.';
  return errors;
}

/** The estimate form's messages, and the request once it has been handed to the mail app.
 * The fields keep their own values, so what is typed before the script loads is still there after. */
export function useEstimateForm() {
  const form = useRef(null);
  // Until the script runs, the browser would send the form itself and put the visitor's details in the address.
  const ready = useSyncExternalStore(neverChanges, inBrowser, inBuiltPage);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  // A link can name the job. A panel picked before the script loaded wins over it.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('job');
    const panels = form.current.elements.job;
    if (!panels.value && jobTypes.includes(asked)) panels.value = asked;
  }, []);

  const change = (event) => {
    // Messages already showing clear as they are fixed; new ones wait for the next submit.
    if (!Object.keys(errors).length) return;
    const current = check(read(event.currentTarget));
    setErrors(Object.fromEntries(Object.entries(current).filter(([field]) => errors[field])));
  };

  const submit = (event) => {
    event.preventDefault();
    const values = read(event.currentTarget);
    const found = check(values);
    setErrors(found);
    const first = Object.keys(empty).find((field) => found[field]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    const request = buildEstimateRequest(values);
    setSent(request);
    window.location.href = request.mailto;
  };

  return { form, errors, sent, ready, change, submit };
}
