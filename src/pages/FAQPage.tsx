import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import Breadcrumb from '../components/Breadcrumb';
import FAQItem from '../components/FAQItem';
import { faqData } from '../data/faqData';
import { pageMeta } from '../data/pageMeta';
import { getFAQPageLD } from '../utils/seo';
import type { FAQItemData } from '../types';

const categories: { key: FAQItemData['category'] | 'all'; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'model', label: '模型介绍' },
  { key: 'test', label: '测试相关' },
  { key: 'result', label: '结果解读' },
  { key: 'general', label: '其他' },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<FAQItemData['category'] | 'all'>('all');

  const filteredFaqs = activeCategory === 'all'
    ? faqData
    : faqData.filter(f => f.category === activeCategory);

  const faqLD = getFAQPageLD(faqData.map(f => ({ question: f.question, answer: f.answer })));

  return (
    <div className="min-h-screen bg-cream">
      <SEOHead
        title={pageMeta.faq.title}
        description={pageMeta.faq.description}
        jsonLd={faqLD}
        canonicalPath="/#/faq"
      />

      <div className="page-container py-8 md:py-12">
        <Breadcrumb items={[{ label: '首页', path: '/' }, { label: '常见问题' }]} />

        {/* Hero */}
        <div className="text-center mb-10 fade-in">
          <h1 className="section-heading mb-3">常见问题</h1>
          <p className="section-subheading">
            关于LAPS人格测试的常见疑问，我们在这里一一解答。如果找不到你想问的，欢迎反馈。
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 slide-up">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.key
                  ? 'bg-forest text-cream shadow-md'
                  : 'bg-card-bg text-mid-brown border border-warm-brown hover:border-forest hover:text-forest'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="max-w-2xl mx-auto space-y-3 slide-up">
          {filteredFaqs.map(faq => (
            <FAQItem key={faq.id} faq={faq} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 slide-up">
          <p className="text-mid-brown mb-3">还有疑问？不如亲自测一下试试！</p>
          <Link
            to="/test"
            className="inline-block px-7 py-3 bg-forest text-cream rounded-2xl text-base font-bold hover:bg-forest-dark transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            开始测试
          </Link>
        </div>
      </div>
    </div>
  );
}
