import { useState } from 'react';
import type { FAQItemData } from '../types';

interface Props {
  faq: FAQItemData;
}

export default function FAQItem({ faq }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <article className="border border-warm-brown rounded-xl overflow-hidden" id={`faq-${faq.id}`}>
      <button
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 bg-card-bg hover:bg-moss/50 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="text-base md:text-lg font-medium text-dark-brown pr-2">{faq.question}</span>
        <svg
          className={`w-5 h-5 text-forest flex-shrink-0 mt-0.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 py-4 text-mid-brown leading-relaxed text-sm md:text-base bg-cream border-t border-warm-brown/50">
            {faq.answer}
          </div>
        </div>
      </div>
    </article>
  );
}
