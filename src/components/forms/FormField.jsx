/** A labeled control on a dark ground, with its hint and error wired up for screen readers. */
export default function FormField({ id, label, as = 'input', hint, error, ...rest }) {
  const Control = as;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-white">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1">
          {hint}
        </p>
      )}
      <Control
        id={id}
        name={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={described || undefined}
        // iOS zooms the page into any field set smaller than 16px.
        className="mt-2 block min-h-[3.5rem] w-full rounded-t-sm border-b-[3px] border-white/60 bg-night-raised px-4 py-3 text-[max(1.125rem,16px)] text-white transition-colors duration-150 [color-scheme:dark] hover:border-white focus:border-white aria-[invalid=true]:border-danger"
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className="bg-danger px-4 py-2.5 font-semibold text-white">
          {error}
        </p>
      )}
    </div>
  );
}
