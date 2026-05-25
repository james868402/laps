import { useState, useEffect } from 'react';
import type { Question } from '../types';

interface Props {
  question: Question;
  selectedValue?: string;
  onAnswer: (value: string) => void;
}

export default function QuestionCard({ question, selectedValue, onAnswer }: Props) {
  const [selected, setSelected] = useState<string | null>(selectedValue || null);

  useEffect(() => {
    setSelected(selectedValue || null);
  }, [question.id, selectedValue]);

  function handleSelect(value: string) {
    setSelected(value);
    onAnswer(value);
  }

  return (
    <div className="fade-in max-w-lg mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-medium text-dark-brown text-center mb-10 leading-relaxed">
        {question.text}
      </h2>

      <div className="space-y-4">
        {question.options.map((opt, i) => {
          const isSelected = selected === opt.value;
          const isOtherSelected = selected !== null && selected !== opt.value;

          const baseClass =
            'w-full text-left px-6 py-5 rounded-xl border-2 transition-all duration-300 cursor-pointer text-base md:text-lg leading-relaxed';
          const colorClass = isSelected
            ? 'border-forest bg-forest text-cream shadow-md'
            : isOtherSelected
              ? 'border-warm-brown bg-card-bg text-muted opacity-60'
              : 'border-warm-brown bg-card-bg text-mid-brown hover:border-forest hover:bg-moss hover:text-dark-brown';

          return (
            <button
              key={i}
              className={`${baseClass} ${colorClass}`}
              onClick={() => handleSelect(opt.value)}
            >
              <span className={`inline-block w-7 h-7 rounded-full border-2 text-center text-sm leading-6 mr-3 ${isSelected ? 'border-cream bg-cream text-forest font-bold' : 'border-warm-brown text-muted'}`}
              >
                {['A', 'B'][i]}
              </span>
              {opt.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
