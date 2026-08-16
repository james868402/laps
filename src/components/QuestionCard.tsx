import { useState, useEffect } from 'react';
import type { Question } from '../types';

const LABELS = ['A', 'B', 'C', 'D'];

interface Props {
  question: Question;
  selectedIndex?: number;
  onAnswer: (index: number) => void;
}

export default function QuestionCard({ question, selectedIndex, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(selectedIndex ?? null);

  useEffect(() => {
    setSelected(selectedIndex ?? null);
  }, [question.id, selectedIndex]);

  function handleSelect(index: number) {
    setSelected(index);
    onAnswer(index);
  }

  return (
    <div className="fade-in max-w-lg mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-medium text-dark-brown text-center mb-8 leading-relaxed">
        {question.text}
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {question.options.map((opt, i) => {
          const isSelected = selected === i;
          const isOtherSelected = selected !== null && selected !== i;

          const baseClass =
            'w-full text-left px-4 py-4 rounded-xl border-2 transition-all duration-300 cursor-pointer text-sm md:text-base leading-relaxed';
          const colorClass = isSelected
            ? 'border-forest bg-forest text-cream shadow-md'
            : isOtherSelected
              ? 'border-warm-brown bg-card-bg text-muted opacity-50'
              : 'border-warm-brown bg-card-bg text-mid-brown hover:border-forest hover:bg-moss hover:text-dark-brown';

          return (
            <button
              key={i}
              className={`${baseClass} ${colorClass}`}
              onClick={() => handleSelect(i)}
            >
              <span
                className={`inline-block w-6 h-6 rounded-full border-2 text-center text-xs leading-5 mb-2 ${
                  isSelected
                    ? 'border-cream bg-cream text-forest font-bold'
                    : 'border-warm-brown text-muted'
                }`}
              >
                {LABELS[i]}
              </span>
              <br />
              {opt.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
