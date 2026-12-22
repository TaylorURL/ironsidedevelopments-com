import { useEffect, useRef, useState } from 'react';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';

/** The written request, for a visitor whose mail app did not open. */
export default function SentRequest({ text }) {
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
    <div ref={panel} role="status" className="mt-10 bg-white p-6 text-ink-body sm:p-8">
      <h3 className="font-display text-[2rem] font-semibold leading-none !text-ink">
        Did your email app open?
      </h3>
      <p className="mt-3 leading-relaxed">
        If not, copy this and send it to{' '}
        <a href={`mailto:${company.email}`} className="font-semibold text-ink underline">
          {company.email}
        </a>
        , or call{' '}
        <a
          href={phoneHref}
          className="whitespace-nowrap font-semibold tabular-nums text-ink underline"
        >
          {company.phone}
        </a>
        .
      </p>
      <pre className="mt-5 whitespace-pre-wrap border-l-[3px] border-brass pl-5 font-sans leading-relaxed text-ink">
        {text}
      </pre>
      <button type="button" onClick={copy} className="btn btn-ink mt-6">
        {copied ? 'Copied' : 'Copy Request'}
      </button>
    </div>
  );
}
