import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import Breadcrumb from '../components/Breadcrumb';
import { pageMeta } from '../data/pageMeta';

const dimensionsDetail = [
  {
    emoji: '⚡',
    letter: 'Load',
    name: '承载方式',
    english: 'Load Bearing Style',
    desc: '衡量你如何管理和调配精力：是倾向于保存还是调动。',
    poles: [
      {
        code: 'S',
        name: '省电型 (Saver)',
        traits: '倾向保存精力，减少消耗。周末需要充電，不喜欢被打扰，做事前先估算精力成本。优势是节能高效，代价是容易错过机会。',
      },
      {
        code: 'D',
        name: '驱动型 (Driver)',
        traits: '容易被目标、反馈和责任调动起来。有事做反而更有精神，空闲反而容易焦虑。优势是执行力强，代价是容易过度消耗。',
      },
    ],
  },
  {
    emoji: '🏠',
    letter: 'Anchor',
    name: '安全锚点',
    english: 'Safety Anchor',
    desc: '衡量你的心理安全感来源于哪里：熟悉可控的私人空间，还是外部的社交互动。',
    poles: [
      {
        code: 'N',
        name: '内巢型 (Nest)',
        traits: '安全感来自熟悉、可控、私人的小环境。独处是充电，被窝是天堂，不喜欢没有准备的社交场合。优势是自给自足，代价是可能过于封闭。',
      },
      {
        code: 'F',
        name: '外场型 (Field)',
        traits: '安全感来自外部世界的互动和关系。喜欢新鲜体验，社交能耗低，容易被环境激活。优势是适应力强，代价是独处太久会低落。',
      },
    ],
  },
  {
    emoji: '🐢',
    letter: 'Pace',
    name: '启动节奏',
    english: 'Activation Pace',
    desc: '衡量你进入工作和行动的方式：缓慢升温后稳定，还是平时不动但瞬间爆发。',
    poles: [
      {
        code: 'G',
        name: '缓启型 (Gradual)',
        traits: '需要预热期，一旦进入状态后稳定持久。不喜欢临时安排和催促，按自己的节奏来效果最好。优势是稳定可靠，代价是启动较慢。',
      },
      {
        code: 'B',
        name: '爆启型 (Burst)',
        traits: '平时可以很佛，但一旦被触发（尤其是临近截止日期）就会突然爆发。不需要预热，但状态来得快去得也快。优势是爆发力强，代价是不够稳定。',
      },
    ],
  },
  {
    emoji: '🛡️',
    letter: 'Strategy',
    name: '压力策略',
    english: 'Stress Strategy',
    desc: '衡量你面对压力和冲突时的应对模式：回避保留能量，还是正面迎击解决。',
    poles: [
      {
        code: 'W',
        name: '撤离型 (Withdraw)',
        traits: '优先回避冲突和消耗源，用独处、抽离和降噪来恢复。不喜欢争辩，能忍则忍。优势是减少无谓消耗，代价是可能积压不满。',
      },
      {
        code: 'A',
        name: '迎击型 (Assert)',
        traits: '倾向直接表达、划清边界、解决问题。不吐不快，遇到不公平会站出来。优势是边界清晰，代价是人际摩擦可能较大。',
      },
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream">
      <SEOHead
        title={pageMeta.about.title}
        description={pageMeta.about.description}
        canonicalPath="/#/about"
      />

      <div className="page-container py-8 md:py-12">
        <Breadcrumb items={[{ label: '首页', path: '/' }, { label: '关于LAPS' }]} />

        {/* Hero */}
        <div className="text-center mb-12 fade-in">
          <div className="flex justify-center mb-4">
            <img src="./logo.png" alt="LAPS" className="w-16 h-16" />
          </div>
          <h1 className="section-heading mb-4">关于 LAPS</h1>
          <p className="section-subheading">
            Life Adaptation Pattern System · 现代生活适应模式系统
          </p>
        </div>

        {/* What is LAPS */}
        <section className="bg-card-bg rounded-2xl border border-warm-brown p-6 md:p-8 mb-8 slide-up">
          <h2 className="text-xl font-semibold text-dark-brown mb-4">什么是 LAPS？</h2>
          <div className="rich-text">
            <p>
              LAPS（Life Adaptation Pattern System，现代生活适应模式系统）是一套面向现代青年生活状态的非临床人格分类框架。
              它不试图定义"你是谁"，而是描述"你如何应对现代生活的消耗"。
            </p>
            <p>
              在高压工作、社交消耗、信息过载和信息轰炸已成为常态的时代，每个人的适应方式各不相同。
              有人靠独处充电，有人在互动中被激活；有人需要提前规划，有人在死线前爆发；有人遇到冲突会回避，有人会选择直接面对。
              LAPS 将这些适应策略系统化为四个维度，组合出16种独特的适应模式。
            </p>
            <p>
              LAPS 不是 MBTI 的竞品。MBTI 关注的是认知偏好（你如何思考和决策），而 LAPS 关注的是生存策略（你如何保存自己）。
              两者可以互补：MBTI 帮你理解思维偏好，LAPS 帮你理解应对模式。
            </p>
          </div>
        </section>

        {/* Four Dimensions */}
        <section className="mb-8">
          <h2 className="section-heading mb-3">四个核心维度</h2>
          <p className="section-subheading mb-8">每个维度有两个对立的端值，你的测试结果将指出你在每个维度上的倾向。</p>

          <div className="space-y-6">
            {dimensionsDetail.map((dim, i) => (
              <div
                key={dim.letter}
                className={`bg-card-bg rounded-2xl border border-warm-brown p-6 md:p-8 slide-up`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{dim.emoji}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-brown">{dim.name}</h3>
                    <p className="text-sm text-muted">{dim.english}</p>
                  </div>
                </div>
                <p className="text-mid-brown mb-5">{dim.desc}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dim.poles.map(pole => (
                    <div key={pole.code} className="bg-cream rounded-xl p-4 border border-warm-brown/50">
                      <span className="inline-block bg-forest text-cream text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                        {pole.code}
                      </span>
                      <h4 className="font-semibold text-dark-brown mb-1.5">{pole.name}</h4>
                      <p className="text-sm text-mid-brown leading-relaxed">{pole.traits}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How Code Works */}
        <section className="bg-card-bg rounded-2xl border border-warm-brown p-6 md:p-8 mb-8 slide-up">
          <h2 className="text-xl font-semibold text-dark-brown mb-4">四字母代码说明</h2>
          <div className="rich-text">
            <p>
              每个LAPS人格类型由一个四位代码标识，顺序为：承载方式 + 安全锚点 + 启动节奏 + 压力策略。
            </p>
            <p>
              例如，代码 <strong className="text-forest">SNGW</strong> 代表：省电型 + 内巢型 + 缓启型 + 撤离型，
              对应的人格昵称是"低能量老鼠人"（正式名称：低耗蛰居型）。
            </p>
            <p>
              四个维度共产生 2×2×2×2 = 16 种组合，恰好对应16种城市动物人格。
              代码是人格的"坐标"，你可以通过代码快速了解该人格在四个维度上的倾向。
            </p>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center slide-up">
          <p className="text-mid-brown mb-4">准备好了解自己的适应模式了吗？</p>
          <Link
            to="/test"
            className="inline-block px-8 py-4 bg-forest text-cream rounded-2xl text-lg font-bold hover:bg-forest-dark transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            开始测试
          </Link>
          <p className="text-xs text-muted mt-3">24道题 · 约5分钟 · 结果永久有效</p>
        </div>
      </div>
    </div>
  );
}
