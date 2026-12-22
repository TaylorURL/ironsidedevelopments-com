import { useState } from 'react';
import { buildEstimateRequest, jobTypes } from '../../services/requests/RequestEmailService';

const empty = { name: '', phone: '', email: '', address: '', job: jobTypes[0], details: '' };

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
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const change = (event) => {
    const next = { ...values, [event.target.name]: event.target.value };
    setValues(next);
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

  return { values, errors, sent, change, submit };
}
