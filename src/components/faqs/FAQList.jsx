import { Plus } from 'lucide-react';
import { iconSize } from '../../constants/icons/IconSizeConstants';

/** Native disclosure rows, so answers open before the script runs. The first starts open. */
export default function FAQList({ faqs }) {
  return (
    <div className="border-t border-night-line">
      {faqs.map((faq, index) => (
        <details key={faq.question} open={index === 0} className="group border-b border-night-line">
          <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.75rem] font-semibold leading-tight text-white lg:text-[2.125rem] transition-colors duration-150 hover:text-vis [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus
              size={iconSize.large}
              aria-hidden="true"
              className="shrink-0 text-brass transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-prose pb-7 text-lg leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
