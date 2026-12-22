import { useState, useSyncExternalStore } from 'react';
import { buildEstimateRequest, jobTypes } from '../../services/requests/RequestEmailService';

const empty = { name: '', phone: '', email: '', address: '', job: '', details: '' };

const neverChanges = () => () => {};
const jobInAddress = () => new URLSearchParams(window.location.search).get('job');
const jobInBuiltPage = () => null;
const inBrowser = () => true;
const inBuiltPage = () => false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(values) {
  const errors = {};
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

/** The estimate form's values, messages and the request once it has been handed to the mail app. */
export function useEstimateForm() {
  const [typed, setTyped] = useState(empty);
  // Read after hydration, so the built page and the browser agree on the first render.
  const asked = useSyncExternalStore(neverChanges, jobInAddress, jobInBuiltPage);
  // Until the script runs, the browser would send the form itself and put the visitor's details in the address.
  const ready = useSyncExternalStore(neverChanges, inBrowser, inBuiltPage);
  const linked = jobTypes.includes(asked) ? asked : jobTypes[0];
  const values = { ...typed, job: typed.job || linked };
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const change = (event) => {
    const next = { ...values, [event.target.name]: event.target.value };
    setTyped(next);
    // Messages already showing clear as they are fixed; new ones wait for the next submit.
    if (Object.keys(errors).length) {
      const current = check(next);
      setErrors(Object.fromEntries(Object.entries(current).filter(([field]) => errors[field])));
    }
  };

  const submit = (event) => {
    event.preventDefault();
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

  return { values, errors, sent, ready, change, submit };
}
