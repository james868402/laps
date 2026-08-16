import { getIntensityLabel } from '../utils/scoring';

interface Props {
  dimensionName: string;
  leftCode: string;
  leftLabel: string;
  rightCode: string;
  rightLabel: string;
  leftScore: number;
  rightScore: number;
  intensity: number;
  winner: 'left' | 'right';
}

export default function IntensityBar(props: Props) {
  const total = props.leftScore + props.rightScore;
  const leftPct = total > 0 ? Math.round((props.leftScore / total) * 100) : 50;
  const label = getIntensityLabel(props.intensity);

  return (
    <div className="bg-cream rounded-xl border border-warm-brown/50 p-4">
      <p className="text-xs text-muted mb-2 font-medium">{props.dimensionName}</p>
      <div className="flex justify-between text-xs mb-1.5">
        <span className={props.winner === 'left' ? 'font-bold text-forest' : 'text-muted'}>
          {props.leftCode} · {props.leftLabel}
        </span>
        <span className={props.winner === 'right' ? 'font-bold text-forest' : 'text-muted'}>
          {props.rightLabel} · {props.rightCode}
        </span>
      </div>
      <div className="h-3 bg-warm-brown/20 rounded-full overflow-hidden flex">
        <div
          style={{ width: `${leftPct}%` }}
          className="bg-forest h-full rounded-l-full transition-all duration-700 ease-out"
        />
        <div
          style={{ width: `${100 - leftPct}%` }}
          className="bg-warm-brown/30 h-full rounded-r-full transition-all duration-700 ease-out"
        />
      </div>
      <p className="text-xs text-muted mt-1.5 text-right">{label}</p>
    </div>
  );
}
