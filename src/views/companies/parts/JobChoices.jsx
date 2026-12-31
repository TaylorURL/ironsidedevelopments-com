import { Check } from 'lucide-react';
import { iconSize } from '../../../constants/icons/IconSizeConstants';
import { jobTypes } from '../../../constants/requests/RequestConstants';
import FieldError from './FieldError';

/** Every kind of job as one slab of panels, two across; the picked panel turns white. */
export default function JobChoices({ error }) {
  return (
    <fieldset
      role="radiogroup"
      aria-required="true"
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? 'job-error' : undefined}
      className="min-w-0"
    >
      <legend className="text-lg font-semibold text-white">What do you need?</legend>
      <div className="mt-3 grid grid-cols-2 gap-[3px]">
        {jobTypes.map((type, index) => (
          <label key={type} className="relative flex cursor-pointer">
            <input
              type="radio"
              id={index === 0 ? 'job' : undefined}
              name="job"
              value={type}
              className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-sm focus-visible:z-10"
            />
            <span className="pointer-events-none flex min-h-[4.25rem] w-full items-center justify-between gap-2 rounded-sm bg-night-raised px-4 py-2 font-display text-[1.3125rem] font-semibold leading-[1.05] text-white transition-colors duration-150 peer-checked:bg-white peer-checked:text-ink peer-hover:bg-night-sky peer-checked:peer-hover:bg-white sm:px-5 sm:text-[1.625rem] lg:text-[clamp(1.25rem,1.7vw,1.875rem)] [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
              {type}
              <Check
                size={iconSize.large}
                aria-hidden="true"
                className="hidden shrink-0 transition-opacity duration-150 sm:block"
              />
            </span>
          </label>
        ))}
      </div>
      {error && <FieldError id="job-error">{error}</FieldError>}
    </fieldset>
  );
}
