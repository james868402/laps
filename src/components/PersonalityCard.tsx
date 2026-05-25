import { Link } from 'react-router-dom';
import type { PersonalityType } from '../types';

interface Props {
  personality: PersonalityType;
}

export default function PersonalityCard({ personality }: Props) {
  return (
    <Link
      to={`/result/${personality.code}`}
      className="group block bg-card-bg rounded-2xl border border-warm-brown overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-forest hover:-translate-y-1"
    >
      {/* Image */}
      <div className="bg-cream flex justify-center py-6 px-4">
        <img
          src={`/images/${personality.imageFile}`}
          alt={personality.nickname}
          loading="lazy"
          className="w-32 h-32 md:w-36 md:h-36 object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Info */}
      <div className="p-4 text-center">
        <div className="inline-block bg-moss text-forest text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
          {personality.code}
        </div>
        <h3 className="text-lg font-bold text-dark-brown mb-0.5">
          {personality.nickname}
        </h3>
        <p className="text-sm text-muted mb-1">{personality.formalName}</p>
        <p className="text-sm text-mid-brown italic leading-relaxed">
          「{personality.oneLiner}」
        </p>
      </div>
    </Link>
  );
}
