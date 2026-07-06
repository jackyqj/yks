import type { Metadata } from 'next'
import Image from 'next/image'
import {
  Server,
  BrainCircuit,
  Compass,
  Droplets,
  Leaf,
  Flame,
  Mail,
  ArrowUpRight,
  Sparkles,
  Database,
  Cloud,
  Workflow,
  ShieldCheck,
  Bot,
  FileSearch,
  Lightbulb,
  Network,
  Layers,
} from 'lucide-react'
import ElementalScene from '@/components/yks/elemental-scene'
import Header from '@/components/yks/header'
import Reveal from '@/components/yks/reveal'
import ContactForm from '@/components/yks/contact-form'

export const metadata: Metadata = {
  title: '源筠昇智慧科技 | 企业电子化 · AI 智能化 · IT 咨询',
  description:
    '源筠昇智慧科技（YKS Intelligence Technology）助力企业完成电子化转型、AI 智能化升级与 IT 架构咨询。以水木之火，燃点企业智能基因；源起微光，筠承万象。',
}

const services = [
  {
    icon: Server,
    element: '水',
    elementClass: 'text-water',
    ring: 'ring-water',
    title: '企业电子化',
    en: 'Digitalization',
    desc: '从纸质流程、遗留系统到云端数字平台的全链路迁移与重构，让数据真正流动起来。',
    points: [
      { icon: Workflow, text: '业务流程数字化重构' },
      { icon: Database, text: '遗留系统集成与迁移' },
      { icon: Cloud, text: '云原生架构落地' },
      { icon: Layers, text: '数据治理与中台建设' },
    ],
  },
  {
    icon: BrainCircuit,
    element: '木',
    elementClass: 'text-wood',
    ring: 'ring-wood',
    title: 'AI 智能化',
    en: 'AI Transformation',
    desc: '将大模型与智能体能力深度嵌入业务流程，从智能客服、文档处理到辅助决策，让企业如竹节生长。',
    points: [
      { icon: Bot, text: '企业智能体构建' },
      { icon: Sparkles, text: '大模型应用开发' },
      { icon: FileSearch, text: '知识库与 RAG 检索' },
      { icon: BrainCircuit, text: '智能决策辅助' },
    ],
  },
  {
    icon: Compass,
    element: '火',
    elementClass: 'text-fire',
    ring: 'ring-fire',
    title: 'IT 咨询',
    en: 'IT Consulting',
    desc: '提供架构设计、技术选型、安全合规与数字化战略咨询，以微光成炬，照亮企业升级之路。',
    points: [
      { icon: Lightbulb, text: '数字化战略规划' },
      { icon: Network, text: '技术架构与选型' },
      { icon: ShieldCheck, text: '安全合规审计' },
      { icon: Compass, text: '实施路径陪跑' },
    ],
  },
]

const elements = [
  {
    icon: Droplets,
    cn: '水',
    pinyin: 'Shuǐ',
    name: '源 · 源头活水',
    desc: '数据与知识是企业智能的源头活水。我们助您打通数据孤岛，让信息如水般滋养每一个业务环节。',
    color: 'text-water',
    glow: 'rgba(94,200,240,0.25)',
  },
  {
    icon: Leaf,
    cn: '木',
    pinyin: 'Mù',
    name: '筠 · 筠竹承象',
    desc: '系统与架构如竹节生长、节节攀升。我们以稳健的工程能力，为企业承载万象业务。',
    color: 'text-wood',
    glow: 'rgba(79,212,154,0.25)',
  },
  {
    icon: Flame,
    cn: '火',
    pinyin: 'Huǒ',
    name: '昇 · 微光成炬',
    desc: '智能如火星燃点，蒸蒸日上。我们以 AI 之力激活企业智能基因，助您在变革中升起。',
    color: 'text-fire',
    glow: 'rgba(251,191,36,0.3)',
  },
]

export default function Home() {
  return (
    <div
      id="top"
      className="relative min-h-screen bg-yks-deep font-sans-cn text-white"
    >
      <Header />

      <main>
        {/* ============== HERO ============== */}
        <section
          aria-label="源筠昇智慧科技首页"
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
        >
          {/* Background layers */}
          <div
            className="absolute inset-0 -z-20"
            style={{
              background:
                'radial-gradient(120% 90% at 50% 30%, #0f3a5f 0%, #071a2b 45%, #04101c 100%)',
            }}
            aria-hidden="true"
          />
          <ElementalScene className="absolute inset-0 -z-10 h-full w-full" />
          {/* Vignette + readability gradient */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(60% 50% at 50% 50%, transparent 0%, rgba(4,16,28,0.55) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center pt-24">
            <div className="animate-float">
              <Image
                src="/YKS.webp"
                alt="源筠昇智慧科技 YKS Intelligence Technology 标志"
                width={112}
                height={112}
                priority
                className="h-24 w-24 rounded-full object-cover ring-2 ring-[#fbbf24]/40 shadow-[0_0_60px_-10px_rgba(251,191,36,0.6)] sm:h-28 sm:w-28"
              />
            </div>

            <p className="mt-7 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.35em] text-white/55">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#5ec8f0]" />
              YKS Intelligence Technology
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#fbbf24]" />
            </p>

            <h1 className="mt-5 font-serif-cn text-4xl font-bold leading-tight text-white sm:text-6xl md:text-7xl">
              源筠昇<span className="text-element-gradient">智慧科技</span>
            </h1>

            <p className="mt-6 font-serif-cn text-lg text-white/85 sm:text-2xl">
              <span className="text-gold-gradient">源起微光</span>
              <span className="mx-2 text-white/30">·</span>
              <span className="text-gold-gradient">筠承万象</span>
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
              以水木之火，燃点企业智能基因。
              <br className="hidden sm:block" />
              我们助力企业完成电子化转型、AI 智能化升级与 IT 架构咨询。
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5ec8f0] via-[#4fd49a] to-[#fbbf24] px-7 py-3.5 text-sm font-semibold text-[#04101c] transition-all hover:shadow-[0_0_36px_-6px_rgba(251,191,36,0.6)]"
              >
                探索核心服务
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10"
              >
                <Mail className="h-4 w-4" />
                联系我们
              </a>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
            <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 p-1.5">
              <span className="h-2 w-1 animate-bounce rounded-full bg-white/70" />
            </div>
          </div>
        </section>

        {/* ============== ABOUT ============== */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32"
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-water">
                <span className="h-px w-8 bg-[#5ec8f0]/60" />
                ABOUT YKS · 关于我们
              </p>
              <h2
                id="about-heading"
                className="mt-4 font-serif-cn text-3xl font-bold leading-tight text-white sm:text-5xl"
              >
                以智能为源，
                <br />
                <span className="text-element-gradient">承企业万象</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/70">
                源筠昇智慧科技（YKS Intelligence
                Technology）是一家专注于企业智能化升级的科技咨询与服务公司。我们以「源、筠、昇」三字为精神内核——
                <span className="text-water">源</span>头活水滋养数据资产，
                <span className="text-wood">筠</span>竹之节承载稳健架构，
                <span className="text-fire">昇</span>腾之火激活智能基因。
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                从传统业务电子化，到大模型驱动的 AI
                智能化，再到全局 IT
                战略咨询，我们陪伴企业在数字化浪潮中找到属于自己的智能基因，并让其在业务深处生根、抽节、蒸蒸日上。
              </p>

              <dl className="mt-10 grid grid-cols-3 gap-4">
                {[
                  { n: '3', l: '核心服务方向', s: '电子化 · AI · 咨询' },
                  { n: '∞', l: '行业可赋能', s: '跨领域落地经验' },
                  { n: '100%', l: '客户陪跑式', s: '从规划到落地' },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="glass-card rounded-2xl p-4 text-center sm:p-5"
                  >
                    <dt className="font-serif-cn text-3xl font-bold text-gold-gradient sm:text-4xl">
                      {s.n}
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-white/80">
                      {s.l}
                    </dd>
                    <dd className="mt-0.5 text-[10px] text-white/45">{s.s}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.15} className="relative">
              <div className="relative mx-auto aspect-square max-w-md">
                {/* Decorative elemental rings */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      'conic-gradient(from 0deg, rgba(94,200,240,0.25), rgba(79,212,154,0.25), rgba(251,191,36,0.35), rgba(94,200,240,0.25))',
                    filter: 'blur(8px)',
                  }}
                  aria-hidden="true"
                />
                <div className="absolute inset-6 rounded-full border border-white/10 bg-[#04101c]/60 backdrop-blur-sm" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    src="/YKS.webp"
                    alt="源筠昇智慧科技标志"
                    width={260}
                    height={260}
                    className="h-40 w-40 rounded-full object-cover ring-1 ring-[#fbbf24]/30 sm:h-52 sm:w-52"
                  />
                </div>
                {/* Floating element chips */}
                {[
                  { cn: '水', cls: 'text-water', pos: 'left-0 top-1/4', d: '0s' },
                  { cn: '木', cls: 'text-wood', pos: 'right-0 top-1/3', d: '1s' },
                  { cn: '火', cls: 'text-fire', pos: 'left-1/4 bottom-0', d: '2s' },
                ].map((e) => (
                  <span
                    key={e.cn}
                    className={`animate-float absolute flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#04101c]/80 font-serif-cn text-xl font-bold backdrop-blur-sm ${e.cls} ${e.pos}`}
                    style={{ animationDelay: e.d }}
                    aria-hidden="true"
                  >
                    {e.cn}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============== VISION ============== */}
        <section
          id="vision"
          aria-labelledby="vision-heading"
          className="relative overflow-hidden border-y border-white/10 py-24 sm:py-32"
        >
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(80% 60% at 50% 0%, rgba(15,58,95,0.6) 0%, transparent 70%), linear-gradient(180deg, #04101c, #071a2b)',
            }}
            aria-hidden="true"
          />
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="text-center">
              <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-wood">
                <span className="h-px w-8 bg-[#4fd49a]/60" />
                OUR VISION · 企业愿景
                <span className="h-px w-8 bg-[#4fd49a]/60" />
              </p>
              <h2
                id="vision-heading"
                className="mx-auto mt-6 max-w-4xl font-serif-cn text-3xl font-bold leading-snug text-white sm:text-5xl md:text-6xl"
              >
                以<span className="text-water">水</span>
                <span className="text-wood">木</span>之
                <span className="text-fire">火</span>，
                <br className="sm:hidden" />
                燃点企业<span className="text-gold-gradient">智能基因</span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65">
                水、木、火，五行相生相养，亦是我们对企业智能化的理解——
                数据为水，架构为木，智能为火。三者相承，方能让企业在时代浪潮中蒸蒸日上。
              </p>
            </Reveal>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {elements.map((el, i) => (
                <Reveal key={el.cn} delay={i * 0.12}>
                  <article
                    className="glass-card group h-full rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1"
                    style={{ boxShadow: `0 0 0 1px rgba(255,255,255,0.06)` }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-serif-cn text-5xl font-bold ${el.color}`}
                      >
                        {el.cn}
                      </span>
                      <el.icon
                        className={`h-7 w-7 ${el.color}`}
                        style={{ filter: `drop-shadow(0 0 10px ${el.glow})` }}
                      />
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/40">
                      {el.pinyin}
                    </p>
                    <h3 className="mt-4 font-serif-cn text-xl font-semibold text-white">
                      {el.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {el.desc}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============== SERVICES ============== */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="mx-auto max-w-7xl px-6 py-24 sm:py-32"
        >
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-fire">
              <span className="h-px w-8 bg-[#fbbf24]/60" />
              CORE SERVICES · 核心服务
              <span className="h-px w-8 bg-[#fbbf24]/60" />
            </p>
            <h2
              id="services-heading"
              className="mt-5 font-serif-cn text-3xl font-bold text-white sm:text-5xl"
            >
              三位一体的<span className="text-element-gradient">智能赋能</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              从基础电子化，到 AI 智能化，再到顶层 IT
              咨询，我们提供覆盖企业升级全周期的专业服务。
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <article
                  className={`glass-card ${s.ring} group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 ${s.elementClass}`}
                    >
                      <s.icon className="h-7 w-7" />
                    </div>
                    <span
                      className={`font-serif-cn text-6xl font-bold opacity-15 ${s.elementClass}`}
                      aria-hidden="true"
                    >
                      {s.element}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif-cn text-2xl font-bold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/40">
                    {s.en}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/65">
                    {s.desc}
                  </p>

                  <ul className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                    {s.points.map((p) => (
                      <li
                        key={p.text}
                        className="flex items-start gap-2 text-xs text-white/70"
                      >
                        <p.icon
                          className={`mt-0.5 h-4 w-4 shrink-0 ${s.elementClass}`}
                        />
                        <span>{p.text}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-7 inline-flex items-center gap-1.5 text-sm font-medium ${s.elementClass} transition-all hover:gap-2.5`}
                  >
                    咨询此服务 <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============== SLOGAN BANNER ============== */}
        <section
          aria-label="品牌主张"
          className="relative overflow-hidden py-24 sm:py-32"
        >
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(70% 80% at 50% 50%, rgba(251,191,36,0.12) 0%, transparent 60%), #04101c',
            }}
            aria-hidden="true"
          />
          <Reveal className="mx-auto max-w-4xl px-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/40">
              BRAND SLOGAN
            </p>
            <h2 className="mt-6 font-serif-cn text-4xl font-bold leading-snug text-white sm:text-6xl md:text-7xl">
              <span className="text-gold-gradient">源起微光</span>
              <span className="mx-3 text-white/25 sm:mx-5">·</span>
              <span className="text-gold-gradient">筠承万象</span>
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/60">
              微光虽小，可成燎原之火；筠竹虽细，能承万象之重。
              <br className="hidden sm:block" />
              源筠昇愿做那一点微光、那一节筠竹，陪伴每一家企业走向智能未来。
            </p>
          </Reveal>
        </section>

        {/* ============== CONTACT ============== */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="relative border-t border-white/10 py-24 sm:py-32"
        >
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                'linear-gradient(180deg, #04101c 0%, #071a2b 100%)',
            }}
            aria-hidden="true"
          />
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-water">
                <span className="h-px w-8 bg-[#5ec8f0]/60" />
                CONTACT · 联系我们
              </p>
              <h2
                id="contact-heading"
                className="mt-5 font-serif-cn text-3xl font-bold text-white sm:text-5xl"
              >
                让智能基因，
                <br />
                <span className="text-element-gradient">从此刻燃点</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
                无论您正处于电子化起步、AI 探索，还是 IT
                架构重塑阶段，欢迎与我们聊聊您的业务。我们的顾问将为您量身定制升级路径。
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="mailto:contact@yksit.com"
                  className="glass-card flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-[#5ec8f0]/40"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5ec8f0]/15 text-water">
                    <Mail className="h-6 w-6" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs text-white/50">商务咨询邮箱</span>
                    <span className="font-mono text-base text-white">
                      contact@yksit.com
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-5 w-5 text-white/40" />
                </a>

                <div className="glass-card flex items-start gap-4 rounded-2xl p-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4fd49a]/15 text-wood">
                    <Sparkles className="h-6 w-6" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-white/50">服务范围</span>
                    <span className="text-sm text-white/80">
                      企业电子化 · AI 智能化 · IT 咨询
                    </span>
                    <span className="mt-1 text-xs text-white/45">
                      覆盖战略规划、架构设计、开发实施与长期陪跑
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass-card rounded-3xl p-6 sm:p-8">
                <h3 className="font-serif-cn text-xl font-semibold text-white">
                  发送您的咨询
                </h3>
                <p className="mt-1 text-sm text-white/55">
                  填写下方表单，我们将在 1 个工作日内回复您。
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ============== FOOTER ============== */}
      <footer className="mt-auto border-t border-white/10 bg-[#03090f]">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <div className="flex items-center gap-3">
                <Image
                  src="/YKS.webp"
                  alt="源筠昇智慧科技标志"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover ring-1 ring-[#fbbf24]/30"
                />
                <div className="flex flex-col leading-tight">
                  <span className="font-serif-cn text-base font-semibold text-white">
                    源筠昇智慧科技
                  </span>
                  <span className="text-[11px] tracking-wider text-white/45">
                    YKS INTELLIGENCE TECHNOLOGY
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm font-serif-cn text-sm text-white/55">
                源起微光，筠承万象。以水木之火，燃点企业智能基因。
              </p>
            </div>

            <nav
              aria-label="页脚导航"
              className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-white/60"
            >
              <a href="#about" className="hover:text-white">
                关于我们
              </a>
              <a href="#vision" className="hover:text-white">
                企业愿景
              </a>
              <a href="#services" className="hover:text-white">
                核心服务
              </a>
              <a href="#contact" className="hover:text-white">
                联系我们
              </a>
            </nav>

            <a
              href="mailto:contact@yksit.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/75 transition-all hover:border-[#fbbf24]/40 hover:text-[#fde68a]"
            >
              <Mail className="h-4 w-4" />
              contact@yksit.com
            </a>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
            <p>
              © {new Date().getFullYear()} 源筠昇智慧科技 · YKS Intelligence
              Technology. All rights reserved.
            </p>
            <p>企业电子化 · AI 智能化 · IT 咨询</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
