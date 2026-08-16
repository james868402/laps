import { forwardRef } from 'react';
import type { PersonalityType } from '../types';

interface Props {
  personality: PersonalityType;
}

const ResultCard = forwardRef<HTMLDivElement, Props>(({ personality }, ref) => {
  return (
    <div
      ref={ref}
      className="bg-cream rounded-2xl overflow-hidden border border-warm-brown max-w-sm mx-auto"
      style={{ minWidth: 320 }}
    >
      {/* 人格图片 */}
      <div className="bg-card-bg flex justify-center py-8 px-4">
        <img
          src={`./images/${personality.imageFile}`}
          alt={personality.nickname}
          className="w-48 h-48 object-contain"
        />
      </div>

      {/* 信息区 */}
      <div className="p-6 text-center">
        <div className="inline-block bg-moss text-forest text-xs font-bold px-3 py-1 rounded-full mb-3">
          {personality.code}
        </div>
        <h3 className="text-lg font-semibold text-dark-brown mb-1">
          {personality.formalName}
        </h3>
        <p className="text-2xl font-bold text-forest mb-2">
          {personality.nickname}
        </p>
        <p className="text-base text-mid-brown italic">
          「{personality.oneLiner}」
        </p>
        <div className="mt-4 pt-4 border-t border-warm-brown">
          <p className="text-sm text-muted mb-1">传播金句</p>
          <p className="text-base text-dark-brown font-medium leading-relaxed">
            {personality.quote}
          </p>
        </div>
        <div className="mt-3 text-xs text-muted">
          LAPS 现代生活适应模式测试
        </div>
      </div>
    </div>
  );
});

ResultCard.displayName = 'ResultCard';
export default ResultCard;
