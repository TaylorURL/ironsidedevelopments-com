import { useEffect, useRef, useState } from 'react';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { useEstimateForm } from '../../hooks/forms/useEstimateForm';
import { jobTypes } from '../../services/requests/RequestEmailService';
import FormField from './FormField';

export default function EstimateForm() {
  const { values, errors, sent, change, submit } = useEstimateForm();
  const field = (id) => ({ id, value: values[id], error: errors[id], onChange: change });

  return (
    <div>
      <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormField label="Name" autoComplete="name" required {...field('name')} />
        </div>
        <FormField label="Phone" type="tel" autoComplete="tel" {...field('phone')} />
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <FormField
          label="Job address or city"
          autoComplete="street-address"
          required
          {...field('address')}
        />
        <FormField label="What do you need?" as="select" {...field('job')}>
          {jobTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </FormField>
        <div className="sm:col-span-2">
          <FormField
            label="Details"
            as="textarea"
            rows={5}
            hint="Rough size, what is there now, and when you want it done."
            {...field('details')}
          />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="btn btn-ink w-full sm:w-auto">
            Email My Request
          </button>
          <p className="mt-3 text-sm text-ink-muted">
            This opens your email app with the message written. Press send there.
          </p>
        </div>
      </form>
      {sent && <SentRequest text={sent.body} />}
    </div>
  );
}

function SentRequest({ text }) {
  const [copied, setCopied] = useState(false);
  const panel = useRef(null);

  useEffect(() => {
    panel.current?.scrollIntoView({ block: 'nearest' });
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={panel} role="status" className="mt-10 border-t-2 border-brass pt-6">
      <h3 className="text-xl">Did your email app open?</h3>
      <p className="mt-2 leading-relaxed">
        If not, copy this and send it to{' '}
        <a href={`mailto:${company.email}`} className="font-semibold underline">
          {company.email}
        </a>
        , or call{' '}
        <a href={phoneHref} className="whitespace-nowrap font-semibold tabular-nums underline">
          {company.phone}
        </a>
        .
      </p>
      <pre className="mt-4 whitespace-pre-wrap border border-line bg-paper p-4 font-sans">
        {text}
      </pre>
      <button type="button" onClick={copy} className="btn btn-line mt-4">
        {copied ? 'Copied' : 'Copy Request'}
      </button>
    </div>
  );
}
