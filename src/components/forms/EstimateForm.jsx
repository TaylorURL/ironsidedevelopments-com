import { useEstimateForm } from '../../hooks/forms/useEstimateForm';
import FormField from './FormField';
import JobChoices from './JobChoices';
import SentRequest from './SentRequest';

export default function EstimateForm() {
  const { values, errors, sent, ready, change, submit } = useEstimateForm();
  const field = (id) => ({ id, value: values[id], error: errors[id], onChange: change });

  return (
    <div>
      <form noValidate onSubmit={submit} className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <JobChoices value={values.job} onChange={change} />
        </div>
        <div className="sm:col-span-2">
          <FormField label="Name" autoComplete="name" required {...field('name')} />
        </div>
        <FormField label="Phone" type="tel" autoComplete="tel" {...field('phone')} />
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <div className="sm:col-span-2">
          <FormField
            label="Job address or city"
            autoComplete="street-address"
            required
            {...field('address')}
          />
        </div>
        <div className="sm:col-span-2">
          <FormField
            label="Details"
            as="textarea"
            rows={4}
            hint="Rough size, what is there now, and when you want it done."
            {...field('details')}
          />
        </div>
        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:gap-6">
          <button
            type="submit"
            disabled={!ready}
            className="btn btn-vis min-h-[4rem] shrink-0 px-9 text-lg"
          >
            Email My Request
          </button>
          <p className="max-w-[36ch]">
            This opens your email app with the message written. Press send there.
          </p>
        </div>
      </form>
      {sent && <SentRequest key={sent.body} text={sent.body} />}
    </div>
  );
}
