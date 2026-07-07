"use client";

import { useState, useEffect } from "react";

/* ════════════════════════════ Sub-components ════════════════════════════ */

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-amber-400" aria-label={`${count} 星评价`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < count ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </span>
  );
}

const SectionTitle = ({ overline, title, subtitle }: { overline?: string; title: string; subtitle?: string }) => (
  <div className="text-center mb-16">
    {overline && <p className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-600 mb-3">{overline}</p>}
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">{title}</h2>
    {subtitle && <p className="mt-3 text-lg text-gray-500 max-w-xl mx-auto">{subtitle}</p>}
  </div>
);

/* ── service SVGs ── */
const IconBW = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="3" width="12" height="16" rx="2" />
    <circle cx="9.5" cy="8.5" r="1.5" fill="currentColor" stroke="none" opacity="0.4" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="15.5" x2="14" y2="15.5" opacity="0.4" />
  </svg>
);
const IconColor = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="7" cy="7" r="2.5" fill="#3B82F6" stroke="none" />
    <circle cx="17" cy="7" r="2.5" fill="#EF4444" stroke="none" />
    <circle cx="7" cy="17" r="2.5" fill="#10B981" stroke="none" />
    <circle cx="17" cy="17" r="2.5" fill="#F59E0B" stroke="none" />
    <circle cx="12" cy="12" r="2.5" fill="#8B5CF6" stroke="none" />
  </svg>
);
const IconBind = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16v16H4z" />
    <path d="M12 4v16" />
    <line x1="7" y1="8" x2="11" y2="8" />
    <line x1="7" y1="12" x2="11" y2="12" />
    <line x1="7" y1="16" x2="11" y2="16" />
    <line x1="13" y1="8" x2="17" y2="8" opacity="0.4" />
    <line x1="13" y1="12" x2="17" y2="12" opacity="0.4" />
    <line x1="13" y1="16" x2="17" y2="16" opacity="0.4" />
  </svg>
);
const IconID = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="14" height="16" rx="2" />
    <rect x="7" y="3" width="14" height="16" rx="2" opacity="0.5" />
    <line x1="10" y1="10" x2="14" y2="10" opacity="0.5" />
    <line x1="10" y1="13" x2="14" y2="13" opacity="0.3" />
  </svg>
);
const IconScan = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="6" width="18" height="12" rx="1" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="7" y1="3" x2="7" y2="6" opacity="0.5" />
    <line x1="17" y1="3" x2="17" y2="6" opacity="0.5" />
    <line x1="7" y1="18" x2="7" y2="21" opacity="0.5" />
    <line x1="17" y1="18" x2="17" y2="21" opacity="0.5" />
  </svg>
);
const IconResume = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <rect x="8" y="5" width="8" height="3" rx="0.5" fill="currentColor" stroke="none" opacity="0.2" />
    <line x1="8" y1="11" x2="16" y2="11" />
    <line x1="8" y1="14" x2="14" y2="14" opacity="0.4" />
    <circle cx="17" cy="17" r="3" fill="currentColor" stroke="none" opacity="0.2" />
    <text x="15.2" y="18.8" fontSize="4" fill="currentColor" fontWeight="bold">★</text>
  </svg>
);

/* ════════════════════════════ Data ════════════════════════════ */

const navLinks = [
  { href: "#hero", label: "首页" },
  { href: "#services", label: "服务" },
  { href: "#pricing", label: "价格" },
  { href: "#reviews", label: "评价" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "联系" },
];

const services = [
  { icon: IconBW, title: "黑白打印", desc: "激光打印，字迹清晰，支持双面，量大价优", color: "from-gray-600 to-gray-800" },
  { icon: IconColor, title: "彩印", desc: "高清彩色，色彩鲜艳，海报/传单/PPT 首选", color: "from-blue-500 to-purple-500" },
  { icon: IconBind, title: "论文装订", desc: "胶装/圈装/精装，封面定制，工整美观", color: "from-emerald-500 to-teal-600" },
  { icon: IconID, title: "证件复印", desc: "身份证/学生证即来即印，1:1 清晰还原", color: "from-orange-400 to-rose-500" },
  { icon: IconScan, title: "扫描", desc: "高精度扫描仪，支持 PDF/JPG，可 OCR 识别", color: "from-cyan-500 to-blue-500" },
  { icon: IconResume, title: "简历打印", desc: "铜版纸/哑粉纸，排版精美，助你拿下 offer", color: "from-indigo-500 to-violet-500" },
];

const pricingPlans = [
  { title: "黑白打印", price: "0.15", unit: "元/页", desc: "A4 激光打印", features: ["70g 复印纸", "双面不加价", "100 页以上 9 折"], featured: false },
  { title: "彩印", price: "1.00", unit: "元/页", desc: "A4 高清彩印", features: ["100g 光面纸", "色彩鲜艳不褪色", "适合海报/宣传页"], featured: true },
  { title: "论文装订", price: "15", unit: "元起", desc: "多种装订方式", features: ["胶装/圈装/精装", "透明/磨砂封面", "200 页以内标准"], featured: false },
  { title: "学生会员", price: "95", unit: "折", desc: "凭学生证享优惠", features: ["所有服务 9.5 折", "社团团印更优惠", "每月特价活动"], featured: false },
];

const reviews = [
  { name: "张同学", major: "计算机科学 大四", text: "毕业论文排版加打印一条龙，速度快得离谱，下午发晚上就拿到了！", stars: 5 },
  { name: "李同学", major: "设计学院 研二", text: "彩印效果太赞了，色差几乎没有，导师看了都说好，以后作品集也来这打。", stars: 5 },
  { name: "王同学", major: "商学院 大三", text: "微信下单真的方便，上课路上发文件，下课就能取，再也不用排长队了。", stars: 5 },
  { name: "赵同学", major: "法学院 大四", text: "司法考试资料几百页，价格比校外便宜太多了，学生党感动哭了。", stars: 5 },
  { name: "陈同学", major: "新闻学院 研一", text: "装订质量很好，封面还帮忙调了排版，细节满分。已经推荐给全宿舍了！", stars: 5 },
  { name: "刘同学", major: "医学院 大五", text: "扫描件清晰度很高，病例资料电子化存档很方便，OCR 识别准确率也不错。", stars: 4 },
];

const faqs = [
  { q: "怎么下单？", a: "添加微信 campus_print，直接发送你要打印的文件，客服会确认价格和数量，付款后即可开始打印。" },
  { q: "多久能取件？", a: "普通打印最快 10 分钟可取。大批量或装订类一般 30 分钟到 2 小时，具体视打印量而定。加急单优先处理。" },
  { q: "支持哪些付款方式？", a: "支持微信支付和支付宝扫码付款，先付款后打印，安全透明。" },
  { q: "能打印论文吗？格式会乱吗？", a: "当然可以！我们支持 PDF、Word、PPT 等主流格式。建议发 PDF 版本确保排版不变，如有需要也可帮忙调整。" },
  { q: "支持哪些文件格式？", a: "支持 PDF、Word (.doc/.docx)、PowerPoint (.ppt/.pptx)、Excel、JPG/PNG 图片等常见格式。" },
  { q: "打印坏了可以免费重印吗？", a: "如因我方设备或操作问题导致打印质量不佳（模糊、偏色、缺页等），免费重印。因文件本身问题不在此列。" },
  { q: "你们在哪里？营业时间是？", a: "学校东区食堂一楼侧面，靠近快递驿站。营业时间：周一至周日 8:00 - 22:00，节假日另行通知。" },
];

/* ════════════════════════════ Main ════════════════════════════ */

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="font-sans antialiased text-gray-800 bg-white selection:bg-blue-100 selection:text-blue-900">
      {/* ══════════ Navbar ══════════ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/70 backdrop-blur-xl border-b border-gray-200/60 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white text-sm font-bold">印</span>
            <span className="text-lg font-bold tracking-tight text-gray-900">校园打印店</span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50/70 rounded-lg transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden lg:inline-flex px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30"
          >
            立即下单
          </a>
          {/* mobile menu button — minimal, just a label */}
          <span className="lg:hidden text-sm font-medium text-blue-600">
            <a href="#contact">立即联系 →</a>
          </span>
        </div>
      </header>

      {/* ══════════ Hero ══════════ */}
      <section id="hero" className="relative pt-28 pb-24 md:pt-40 md:pb-32 px-6 overflow-hidden">
        {/* bg decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 via-white to-white -z-10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-blue-200/30 via-blue-100/20 to-transparent rounded-full blur-3xl -z-10" />
        <div className="absolute top-40 right-0 w-72 h-72 bg-sky-100/40 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl -z-10" />

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* text */}
          <div className="text-center lg:text-left">
            <span className="inline-block px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase text-blue-700 bg-blue-100/70 backdrop-blur-sm rounded-full mb-6">
              🏫 校园打印店
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
              手机下单
              <br />
              <span className="text-blue-600">最快 10 分钟取件</span>
            </h1>
            <p className="mt-5 text-lg md:text-xl text-gray-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
              毕业论文、课程资料、简历打印，一站式服务。
              <br />
              微信发送文件 &rarr; 确认价格 &rarr; 到店即取。
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5">
                立即联系
              </a>
              <a href="#pricing" className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-200 hover:-translate-y-0.5">
                查看价格
              </a>
            </div>
            {/* trust signals */}
            <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-gray-400">
              <span className="flex items-center gap-1.5">⚡ 最快 10 分钟</span>
              <span className="flex items-center gap-1.5">💰 学生优惠价</span>
              <span className="flex items-center gap-1.5">💬 微信即发即打</span>
            </div>
          </div>
          {/* hero image placeholder */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-80 h-96 bg-gradient-to-br from-blue-100 via-white to-sky-50 rounded-3xl border border-gray-200/60 shadow-2xl shadow-blue-500/10 overflow-hidden flex items-center justify-center group">
              <div className="text-center p-8">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform duration-500">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="3" width="12" height="16" rx="2" />
                    <circle cx="9.5" cy="8.5" r="1.5" fill="white" stroke="none" opacity="0.4" />
                    <line x1="8" y1="13" x2="16" y2="13" stroke="white" />
                    <line x1="8" y1="15.5" x2="14" y2="15.5" stroke="white" opacity="0.4" />
                  </svg>
                </div>
                <p className="mt-4 text-gray-400 text-sm font-medium">打印效果示意图</p>
                <div className="mt-4 space-y-2">
                  <div className="h-2 w-48 mx-auto rounded bg-gray-200" />
                  <div className="h-2 w-36 mx-auto rounded bg-gray-100" />
                  <div className="h-2 w-40 mx-auto rounded bg-gray-100" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 服务 ══════════ */}
      <section id="services" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle overline="Services" title="服务项目" subtitle="覆盖你学习生活中所有打印需求" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div
                key={i}
                className="group relative p-8 rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1.5 transition-all duration-300 cursor-default"
              >
                {/* gradient line on top */}
                <div className={`absolute top-0 left-6 right-6 h-0.5 rounded bg-gradient-to-r ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} bg-opacity-10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`} style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}>
                  <span className="text-blue-600"><s.icon /></span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 价格 ══════════ */}
      <section id="pricing" className="py-24 md:py-32 px-6 bg-gray-50/70">
        <div className="max-w-7xl mx-auto">
          <SectionTitle overline="Pricing" title="价格透明" subtitle="学生优惠价，无任何隐藏费用" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPlans.map((p, i) => (
              <div
                key={i}
                className={`relative p-7 rounded-2xl bg-white border shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col ${
                  p.featured
                    ? "border-blue-500 shadow-lg shadow-blue-200/50 ring-1 ring-blue-500/20 scale-[1.02] lg:scale-[1.04]"
                    : "border-gray-200/80"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full whitespace-nowrap shadow-md">
                    最受欢迎
                  </span>
                )}
                <h3 className={`text-lg font-semibold ${p.featured ? "text-blue-600" : "text-gray-900"}`}>{p.title}</h3>
                <p className="text-xs text-gray-400 mt-1">{p.desc}</p>
                <div className="mt-5 flex items-baseline gap-0.5">
                  <span className="text-sm text-gray-400">¥</span>
                  <span className={`text-4xl font-extrabold tracking-tight ${p.featured ? "text-blue-600" : "text-gray-900"}`}>{p.price}</span>
                  <span className="text-sm text-gray-400 ml-0.5">{p.unit}</span>
                </div>
                <ul className="mt-6 space-y-3 flex-1">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5 text-blue-500">
                        <polyline points="20,6 9,17 4,12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-6 block text-center py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    p.featured
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/20"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  立即下单
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 评价 ══════════ */}
      <section id="reviews" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle overline="Reviews" title="同学怎么说" subtitle="来自真实校园用户的评价" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="p-7 rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <Stars count={r.stars} />
                <p className="mt-4 text-gray-700 leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
                <div className="mt-5 pt-5 border-t border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{r.name}</p>
                    <p className="text-xs text-gray-400">{r.major}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section id="faq" className="py-24 md:py-32 px-6 bg-gray-50/70">
        <div className="max-w-3xl mx-auto">
          <SectionTitle overline="FAQ" title="常见问题" subtitle="快速找到你想要的答案" />
          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 ${
                  openFaq === idx
                    ? "border-blue-200 bg-white shadow-md"
                    : "border-gray-200 bg-white/80 hover:border-gray-300"
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 text-left font-medium text-gray-900 flex justify-between items-center gap-4"
                >
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm transition-all duration-300 ${
                      openFaq === idx
                        ? "bg-blue-600 text-white rotate-45"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    openFaq === idx ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">{item.a}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 联系 ══════════ */}
      <section id="contact" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <SectionTitle overline="Contact" title="联系我们" subtitle="微信发送文件，马上开始打印" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* left: info cards */}
            <div className="space-y-5">
              {/* QR code */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow duration-300">
                <div className="w-20 h-20 shrink-0 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="3" height="3" rx="0.5" />
                    <rect x="18" y="18" width="3" height="3" rx="0.5" />
                    <rect x="14" y="18" width="3" height="3" rx="0.5" />
                    <rect x="18" y="14" width="3" height="3" rx="0.5" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">微信扫码</h4>
                  <p className="text-sm text-gray-500 mt-0.5">微信号：campus_print</p>
                  <p className="text-xs text-gray-400">扫一扫添加，直接发文件</p>
                </div>
              </div>
              {/* phone */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow duration-300">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">电话</h4>
                  <p className="text-sm text-gray-500 mt-0.5">138-0000-0000</p>
                </div>
              </div>
              {/* hours */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow duration-300">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-amber-50 flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">营业时间</h4>
                  <p className="text-sm text-gray-500 mt-0.5">周一至周日 8:00 - 22:00</p>
                  <p className="text-xs text-gray-400">节假日另行通知</p>
                </div>
              </div>
              {/* address */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow duration-300">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-rose-50 flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E11D48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">店铺地址</h4>
                  <p className="text-sm text-gray-500 mt-0.5">XX 大学东区食堂一楼</p>
                  <p className="text-xs text-gray-400">靠近快递驿站</p>
                </div>
              </div>
            </div>
            {/* right: map placeholder */}
            <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-gradient-to-br from-blue-50 to-sky-50 flex flex-col items-center justify-center min-h-[320px]">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#93C5FD" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" fill="#BFDBFE" stroke="none" />
              </svg>
              <p className="mt-4 text-sm font-medium text-gray-400">校园地图示意</p>
              <p className="text-xs text-gray-300 mt-1">东区食堂 · 一楼侧面</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="w-16 h-1.5 rounded-full bg-blue-200" />
                <span className="w-8 h-1.5 rounded-full bg-gray-200" />
                <span className="w-12 h-1.5 rounded-full bg-blue-200" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ Footer ══════════ */}
      <footer className="border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold">印</span>
                <span className="text-lg font-bold text-gray-900">校园打印店</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                让打印更简单，更快捷。
                <br />
                服务每一位认真学习的你。
              </p>
            </div>
            {/* 快速导航 */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">快速导航</h4>
              <ul className="space-y-2.5 text-sm text-gray-500">
                {navLinks.filter(l => l.label !== "首页").map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="hover:text-blue-600 transition-colors">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            {/* 服务项目 */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">服务项目</h4>
              <ul className="space-y-2.5 text-sm text-gray-500">
                {["黑白打印", "彩印", "论文装订", "简历打印", "证件复印", "扫描"].map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            {/* 联系 */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">联系我们</h4>
              <ul className="space-y-2.5 text-sm text-gray-500">
                <li>微信：campus_print</li>
                <li>电话：138-0000-0000</li>
                <li>地址：东区食堂一楼</li>
                <li>时间：8:00 - 22:00</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-400">
            <p>&copy; 2026 校园打印店 · 让打印更轻松</p>
            <p>用心服务每一位同学 🧡</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
