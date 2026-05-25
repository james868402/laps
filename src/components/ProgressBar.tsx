interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full max-w-lg mx-auto mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-muted">答题进度</span>
        <span className="text-sm text-mid-brown font-medium">{current}/{total}</span>
      </div>
      <div className="w-full h-2 bg-moss rounded-full overflow-hidden">
        <div
          className="h-full bg-forest rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
