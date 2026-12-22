import { Plus } from 'lucide-react';
import { iconSize } from '../../constants/icons/IconSizeConstants';

/** Native disclosure rows, so answers open before the script runs. */
export default function FAQList({ faqs }) {
  return (
    <div className="border-t border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group border-b border-line">
          <summary className="flex min-h-[4rem] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus
              size={iconSize.large}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-prose pb-6 leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
