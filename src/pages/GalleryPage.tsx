import { useState } from 'react';
import SEOHead from '../components/SEOHead';
import Breadcrumb from '../components/Breadcrumb';
import PersonalityCard from '../components/PersonalityCard';
import { personalities } from '../data/personalities';
import { pageMeta } from '../data/pageMeta';

const filters = [
  {
    label: '承载方式',
    key: 'load' as const,
    options: [
      { value: 'S', label: '省电型 S' },
      { value: 'D', label: '驱动型 D' },
    ],
  },
  {
    label: '安全锚点',
    key: 'anchor' as const,
    options: [
      { value: 'N', label: '内巢型 N' },
      { value: 'F', label: '外场型 F' },
    ],
  },
  {
    label: '启动节奏',
    key: 'pace' as const,
    options: [
      { value: 'G', label: '缓启型 G' },
      { value: 'B', label: '爆启型 B' },
    ],
  },
  {
    label: '压力策略',
    key: 'strategy' as const,
    options: [
      { value: 'W', label: '撤离型 W' },
      { value: 'A', label: '迎击型 A' },
    ],
  },
];

export default function GalleryPage() {
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});

  function toggleFilter(key: string, value: string) {
    setActiveFilters(prev => {
      const next = { ...prev };
      if (next[key] === value) {
        delete next[key];
      } else {
        next[key] = value;
      }
      return next;
    });
  }

  const filtered = personalities.filter(p => {
    for (const [key, value] of Object.entries(activeFilters)) {
      const idx = { load: 0, anchor: 1, pace: 2, strategy: 3 }[key];
      if (idx !== undefined && p.code[idx] !== value) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-cream">
      <SEOHead
        title={pageMeta.gallery.title}
        description={pageMeta.gallery.description}
        canonicalPath="/#/gallery"
      />

      <div className="page-container py-8 md:py-12">
        <Breadcrumb items={[{ label: '首页', path: '/' }, { label: '人格图鉴' }]} />

        {/* Hero */}
        <div className="text-center mb-10 fade-in">
          <h1 className="section-heading mb-3">全部16种人格类型</h1>
          <p className="section-subheading">
            LAPS 将现代人的适应模式归纳为16种城市动物人格。每种都有独特的适应方式和生存智慧。
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 slide-up">
          <div className="flex flex-wrap gap-4 justify-center">
            {filters.map(f => (
              <div key={f.key} className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-muted font-medium">{f.label}</span>
                <div className="flex gap-1">
                  {f.options.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => toggleFilter(f.key, opt.value)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        activeFilters[f.key] === opt.value
                          ? 'bg-forest text-cream shadow-md'
                          : 'bg-card-bg text-mid-brown border border-warm-brown hover:border-forest hover:text-forest'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {Object.keys(activeFilters).length > 0 && (
            <div className="text-center mt-4">
              <button
                onClick={() => setActiveFilters({})}
                className="text-xs text-forest hover:underline"
              >
                清除所有筛选
              </button>
              <span className="text-xs text-muted ml-2">
                （{filtered.length} 个结果）
              </span>
            </div>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 slide-up">
          {filtered.map(p => (
            <PersonalityCard key={p.code} personality={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted">
            <p className="text-lg mb-2">没有匹配的人格类型</p>
            <button
              onClick={() => setActiveFilters({})}
              className="text-forest hover:underline text-sm"
            >
              清除筛选条件
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
