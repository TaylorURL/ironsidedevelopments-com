/** What is wrong with a field, right under it. */
export default function FieldError({ id, children }) {
  return (
    <p id={id} className="bg-danger px-4 py-2.5 font-semibold text-white">
      {children}
    </p>
  );
}
