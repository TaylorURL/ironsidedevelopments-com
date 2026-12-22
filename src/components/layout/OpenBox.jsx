/** The logo's open box around a title: `label` sits in the gap of the top edge. `drawn` draws it on load. */
export default function OpenBox({
  as = 'div',
  label,
  labelClass = '',
  drawn = false,
  className = '',
  bodyClass = '',
  children,
}) {
  const Tag = as;
  return (
    <Tag className={`open-box ${drawn ? 'open-box-drawn' : ''} ${className}`}>
      <span className="open-box-top">
        <span className="open-box-corner" />
        <span className={labelClass}>{label}</span>
        <span className="open-box-corner" />
      </span>{' '}
      <Tag className={`open-box-body ${bodyClass}`}>
        {children}
        <span className="open-box-base" />
      </Tag>
    </Tag>
  );
}
