import { useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPersonality, isValidCode } from '../data/personalityMap';
import { useQuiz, getStoredScores } from '../context/QuizContext';
import { getDimensionLabel } from '../utils/scoring';
import { getResultMeta, getResultJsonLD } from '../utils/seo';
import type { ScoringResult } from '../types';
import SEOHead from '../components/SEOHead';
import Breadcrumb from '../components/Breadcrumb';
import ResultCard from '../components/ResultCard';
import ShareButton from '../components/ShareButton';
import IntensityBar from '../components/IntensityBar';

export default function ResultPage() {
  const { typeCode } = useParams<{ typeCode: string }>();
  const navigate = useNavigate();
  const { state, resetQuiz } = useQuiz();
  const resultCardRef = useRef<HTMLDivElement>(null);

  const scoringResult: ScoringResult | null = state.result ?? getStoredScores();
  // Use scoringResult's code for winner indicators when available (ensures intensity bars
  // match the actual test session), fall back to URL param for direct/shared links.
  const displayCode = scoringResult?.code ?? typeCode!;

  if (!typeCode || !isValidCode(typeCode)) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-5">
        <p className="text-lg text-mid-brown mb-4">未找到对应的人格类型</p>
        <Link
          to="/"
          className="px-6 py-3 bg-forest text-cream rounded-xl font-medium hover:bg-forest-dark transition-colors"
        >
          返回首页
        </Link>
      </div>
    );
  }

  const personality = getPersonality(typeCode)!;
  const meta = getResultMeta(personality);
  const jsonLd = getResultJsonLD(personality);
  const code = displayCode;

  function handleRetry() {
    resetQuiz();
    navigate('/test');
  }

  return (
    <div className="min-h-screen bg-cream">
      <SEOHead
        title={meta.title}
        description={meta.description}
        ogImage={`/images/${personality.imageFile}`}
        jsonLd={jsonLd}
        canonicalPath={`/#/result/${typeCode}`}
      />

      <div className="page-container py-8 md:py-12">
        <Breadcrumb items={[
          { label: '首页', path: '/' },
          { label: '测试结果' },
          { label: personality.nickname },
        ]} />

        {/* Result Card */}
        <div className="mb-8 fade-in">
          <ResultCard ref={resultCardRef} personality={personality} />
        </div>

        {/* Dimension Labels */}
        <div className="mb-4 slide-up">
          <p className="text-sm text-muted text-center mb-2">你的四个维度结果</p>
          <p className="text-base text-dark-brown text-center font-medium leading-relaxed">
            {getDimensionLabel(code)}
          </p>
        </div>

        {/* Intensity Bars */}
        {scoringResult && (
          <div className="mb-6 slide-up">
            <h3 className="text-base font-semibold text-dark-brown text-center mb-4">
              维度倾向强度
            </h3>
            <div className="space-y-3">
              <IntensityBar
                dimensionName="承载方式"
                leftCode="S" leftLabel="省电型"
                rightCode="D" rightLabel="驱动型"
                leftScore={scoringResult.scores.Load.S}
                rightScore={scoringResult.scores.Load.D}
                intensity={scoringResult.intensities.Load}
                winner={code[0] === 'S' ? 'left' : 'right'}
              />
              <IntensityBar
                dimensionName="安全锚点"
                leftCode="N" leftLabel="内巢型"
                rightCode="F" rightLabel="外场型"
                leftScore={scoringResult.scores.Anchor.N}
                rightScore={scoringResult.scores.Anchor.F}
                intensity={scoringResult.intensities.Anchor}
                winner={code[1] === 'N' ? 'left' : 'right'}
              />
              <IntensityBar
                dimensionName="启动节奏"
                leftCode="G" leftLabel="缓启型"
                rightCode="B" rightLabel="爆启型"
                leftScore={scoringResult.scores.Pace.G}
                rightScore={scoringResult.scores.Pace.B}
                intensity={scoringResult.intensities.Pace}
                winner={code[2] === 'G' ? 'left' : 'right'}
              />
              <IntensityBar
                dimensionName="压力策略"
                leftCode="W" leftLabel="撤离型"
                rightCode="A" rightLabel="迎击型"
                leftScore={scoringResult.scores.Strategy.W}
                rightScore={scoringResult.scores.Strategy.A}
                intensity={scoringResult.intensities.Strategy}
                winner={code[3] === 'W' ? 'left' : 'right'}
              />
            </div>
          </div>
        )}

        {/* Personality Description */}
        <div className="bg-card-bg rounded-2xl border border-warm-brown p-6 mb-6 slide-up">
          <h3 className="text-lg font-semibold text-dark-brown mb-3">
            关于 {personality.nickname}
          </h3>
          <p className="text-mid-brown leading-relaxed text-base">
            {personality.description}
          </p>
        </div>

        {/* Traits */}
        <div className="bg-card-bg rounded-2xl border border-warm-brown p-6 mb-6 slide-up">
          <h3 className="text-lg font-semibold text-dark-brown mb-3">典型表现</h3>
          <ul className="space-y-2">
            {personality.traits.map((t, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-forest mt-1 flex-shrink-0">●</span>
                <span className="text-mid-brown leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quote */}
        <div className="text-center mb-6 slide-up">
          <p className="text-sm text-muted mb-1">传播金句</p>
          <p className="text-xl md:text-2xl font-bold text-forest leading-relaxed">
            「{personality.quote}」
          </p>
        </div>

        {/* Moments Copy */}
        <div className="bg-card-bg rounded-2xl border border-warm-brown p-6 mb-8 slide-up">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-dark-brown">朋友圈文案</h3>
            <span className="text-xs text-muted">可复制后到微信粘贴</span>
          </div>
          <pre className="text-mid-brown text-sm leading-relaxed whitespace-pre-wrap font-sans bg-cream rounded-xl p-4 border border-warm-brown">
            {personality.momentsCopy}
          </pre>
        </div>

        {/* Share Buttons */}
        <div className="mb-8 slide-up">
          <ShareButton
            resultCardRef={resultCardRef}
            momentsCopy={personality.momentsCopy}
            nickname={personality.nickname}
          />
        </div>

        {/* Links */}
        <div className="text-center space-y-3 slide-up">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1 text-forest hover:underline text-sm"
          >
            查看全部16种人格类型
          </Link>
          <br />
          <Link
            to="/about"
            className="inline-flex items-center gap-1 text-muted hover:text-forest transition-colors text-sm"
          >
            了解更多关于LAPS
          </Link>
          <br />
          <button
            onClick={handleRetry}
            className="text-muted hover:text-forest transition-colors text-sm underline underline-offset-4"
          >
            重新测试
          </button>
        </div>
      </div>
    </div>
  );
}
