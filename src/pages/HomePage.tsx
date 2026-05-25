import { useNavigate, Link } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import DimensionIntro from '../components/DimensionIntro';
import SEOHead from '../components/SEOHead';
import { personalities } from '../data/personalities';
import { faqData } from '../data/faqData';
import { pageMeta } from '../data/pageMeta';
import FAQItem from '../components/FAQItem';

const featuredCodes = ['SNGW', 'DFBA', 'SFGA', 'DNGA', 'DFGW', 'DNBW'];

export default function HomePage() {
  const navigate = useNavigate();
  const { startQuiz, restoreProgress, hasUnfinished } = useQuiz();
  const unfinished = hasUnfinished();

  function handleStart() {
    startQuiz();
    navigate('/test');
  }

  function handleContinue() {
    restoreProgress();
    navigate('/test');
  }

  const featuredPersonalities = featuredCodes
    .map(code => personalities.find(p => p.code === code)!)
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-cream">
      <SEOHead
        title={pageMeta.home.title}
        description={pageMeta.home.description}
        canonicalPath="/"
      />

      {/* ===== Section 1: Hero ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-moss/30 to-cream">
        <div className="max-w-4xl mx-auto px-5 pt-16 pb-16 md:pt-24 md:pb-20 text-center">
          {/* Logo */}
          <div className="flex justify-center mb-6 fade-in">
            <img src="/logo.png" alt="LAPS" className="w-16 h-16 md:w-20 md:h-20" />
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-dark-brown mb-4 leading-tight fade-in">
            你是什么<br className="md:hidden" />
            <span className="text-forest">城市动物</span>？
          </h1>

          <p className="text-base md:text-xl text-forest font-semibold mb-4 fade-in">
            LAPS 现代生活适应模式系统
          </p>

          <p className="text-sm md:text-lg text-mid-brown max-w-xl mx-auto leading-relaxed mb-8 fade-in">
            LAPS 是一套面向现代青年生活状态的人格分类框架。
            它从承载方式、安全锚点、启动节奏和压力策略四个维度，
            解释你在高压生活、社交消耗和任务压力下的典型适应方式。
          </p>

          {/* CTA Buttons */}
          <div className="space-y-3 fade-in">
            <button
              onClick={handleStart}
              className="w-full max-w-sm px-8 py-4 bg-forest text-cream rounded-2xl text-lg font-bold
                         hover:bg-forest-dark transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
            >
              开始测试
            </button>

            {unfinished && (
              <div>
                <p className="text-sm text-muted mb-2">检测到你有未完成的测试</p>
                <button
                  onClick={handleContinue}
                  className="w-full max-w-sm px-8 py-3 border-2 border-forest text-forest rounded-2xl
                             text-base font-medium hover:bg-moss transition-all"
                >
                  继续上次测试
                </button>
              </div>
            )}
          </div>

          <p className="text-xs text-muted mt-5 fade-in">
            20道选择题 · 约3分钟完成 · 结果永久有效
          </p>
        </div>
      </section>

      {/* ===== Section 2: What is LAPS ===== */}
      <section className="max-w-3xl mx-auto px-5 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0 hidden md:block">
            <img src="/logo.png" alt="LAPS" className="w-28 h-28 opacity-80" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-brown mb-3">
              什么是 LAPS？
            </h2>
            <p className="text-mid-brown leading-relaxed mb-3">
              LAPS（Life Adaptation Pattern System）不是测你像什么动物，而是测你如何在现代生活里保存自己。
              它从四个维度系统描述你在高压、消耗和不确定性下的适应策略。
              动物称号只是传播昵称，分类的依据是严谨的四维人格模型。
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1 text-forest font-medium hover:underline"
            >
              了解更多
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Section 3: Four Dimensions ===== */}
      <section className="bg-card-bg py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-5">
          <h2 className="text-2xl md:text-3xl font-bold text-dark-brown text-center mb-3">
            四个核心维度
          </h2>
          <p className="text-sm md:text-base text-mid-brown text-center max-w-lg mx-auto mb-8 leading-relaxed whitespace-nowrap">
            每个维度有两个对立的端值，你的测试结果将指出你在每个维度上的倾向。
          </p>
          <DimensionIntro />
        </div>
      </section>

      {/* ===== Section 4: Featured Personalities ===== */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-dark-brown text-center mb-3">
          探索人格类型
        </h2>
        <p className="text-sm md:text-base text-mid-brown text-center max-w-lg mx-auto mb-8 leading-relaxed">
          16种独特的城市动物人格，每种都有不同的适应方式和生存智慧。
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {featuredPersonalities.map(p => (
            <Link
              key={p.code}
              to={`/result/${p.code}`}
              className="group block bg-card-bg rounded-xl border border-warm-brown overflow-hidden transition-all duration-300 hover:shadow-md hover:border-forest hover:-translate-y-1"
            >
              <div className="bg-cream flex justify-center py-3">
                <img
                  src={`/images/${p.imageFile}`}
                  alt={p.nickname}
                  loading="lazy"
                  className="w-20 h-20 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-3 text-center">
                <p className="text-sm font-bold text-dark-brown">{p.nickname}</p>
                <p className="text-xs text-muted mt-0.5">{p.oneLiner}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1 text-forest font-medium hover:underline"
          >
            查看全部16种人格
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ===== Section 5: Why Take the Test ===== */}
      <section className="bg-card-bg py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-5">
          <h2 className="text-2xl md:text-3xl font-bold text-dark-brown text-center mb-8">
            为什么做这个测试？
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                emoji: '🔍',
                title: '了解自己',
                desc: '深度认识自己在精力管理、社交、行动和压力方面的适应模式。不是给你贴标签，而是帮你理解你为什么会以某种方式反应。',
              },
              {
                emoji: '🤝',
                title: '改善关系',
                desc: '理解他人为什么和你的方式不同。不是谁对谁错，只是适应模式不同。学会用对方的"语言"沟通。',
              },
              {
                emoji: '💚',
                title: '自我接纳',
                desc: '你的模式不是缺陷，而是在特定环境下形成的适应策略。理解它，尊重它，然后在需要时调整它。',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-cream rounded-xl p-6 text-center border border-warm-brown/50 hover:shadow-md transition-all duration-300"
              >
                <span className="text-4xl block mb-3">{item.emoji}</span>
                <h3 className="text-lg font-semibold text-dark-brown mb-2">{item.title}</h3>
                <p className="text-sm text-mid-brown leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 6: Final CTA ===== */}
      <section className="max-w-2xl mx-auto px-5 py-12 md:py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-dark-brown mb-4">
          准备好发现你的城市动物了吗？
        </h2>
        <p className="text-mid-brown mb-8">
          已有超过 50,000 人完成了测试，了解了自己的适应模式。
        </p>
        <button
          onClick={handleStart}
          className="w-full max-w-sm px-8 py-4 bg-forest text-cream rounded-2xl text-lg font-bold
                     hover:bg-forest-dark transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
        >
          开始免费测试
        </button>
        <p className="text-xs text-muted mt-4">无需注册 · 无数据收集 · 全部在浏览器本地完成</p>
      </section>

      {/* ===== Section 7: FAQ Teasers ===== */}
      <section className="bg-card-bg py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-5">
          <h2 className="text-2xl md:text-3xl font-bold text-dark-brown text-center mb-3">
            常见问题
          </h2>
          <p className="text-sm text-muted text-center mb-6">关于LAPS的一些热门问答</p>
          <div className="space-y-3 mb-6">
            {faqData.slice(0, 4).map(faq => (
              <FAQItem key={faq.id} faq={faq} />
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-1 text-forest font-medium hover:underline"
            >
              查看全部常见问题
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
