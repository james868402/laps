const dimensions = [
  {
    emoji: '⚡',
    label: '承载方式',
    letters: 'S / D',
    title: 'Load · 承载方式',
    question: '你是省电保存型（S），还是驱动调动型（D）？',
    detail: 'S型倾向保存精力，减少消耗；D型更容易被目标、反馈和责任调动起来。',
  },
  {
    emoji: '🏠',
    label: '安全锚点',
    letters: 'N / F',
    title: 'Anchor · 安全锚点',
    question: '你是内巢型（N），还是外场型（F）？',
    detail: 'N型安全感来自熟悉可控的私人空间；F型更容易在外部互动中被激活。',
  },
  {
    emoji: '🐢',
    label: '启动节奏',
    letters: 'G / B',
    title: 'Pace · 启动节奏',
    question: '你是缓启型（G），还是爆启型（B）？',
    detail: 'G型需要预热但进入后稳定；B型平时不动，一旦触发就突然爆发。',
  },
  {
    emoji: '🛡️',
    label: '压力策略',
    letters: 'W / A',
    title: 'Strategy · 压力策略',
    question: '你是撤离型（W），还是迎击型（A）？',
    detail: 'W型优先回避降噪，减少刺激；A型倾向表达、划边界或直接解决。',
  },
];

export default function DimensionIntro() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
      {dimensions.map((d) => (
        <div
          key={d.label}
          className="bg-card-bg rounded-xl p-5 text-left border border-warm-brown hover:border-forest/30 hover:shadow-sm transition-all duration-300"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <span className="text-2xl">{d.emoji}</span>
            <span className="text-xs font-medium text-forest bg-moss px-2 py-0.5 rounded">
              {d.letters}
            </span>
          </div>
          <h3 className="font-semibold text-dark-brown mb-1 text-base">{d.title}</h3>
          <p className="text-sm text-mid-brown mb-1.5 truncate">{d.question}</p>
          <p className="text-xs text-muted truncate">{d.detail}</p>
        </div>
      ))}
    </div>
  );
}
