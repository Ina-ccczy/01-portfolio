"use client";

import { useState } from "react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: "如何下单？", a: "通过微信联系客服，发送文件即可。" },
    { q: "支付方式有哪些？", a: "支持微信支付、支付宝。" },
    { q: "取件需要多久？", a: "最快10分钟，一般30分钟内。" },
    { q: "支持哪些文件格式？", a: "PDF、Word、PPT、图片等。" },
    { q: "可以退换吗？", a: "如有质量问题，可免费重印。" },
  ];

  return (
    <div className="font-sans antialiased text-gray-800 bg-white">
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-600">🖨️</span>
            <span className="text-xl font-semibold">校园印务</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href=" ">服务</a >
            <a href="#pricing">价格</a >
            <a href="#reviews">评价</a >
            <a href="#faq">FAQ</a >
            <a href="#contact">联系</a >
          </nav>
          <a href="#contact" className="hidden md:block px-4 py-2 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700 transition">立即下单</a >
        </div>
      </header>

      <section className="pt-32 pb-20 px-6 text-center bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900">校园打印店</h1>
          <p className="mt-4 text-xl text-gray-600">手机下单 · 微信联系 · 最快10分钟取件</p >
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-500/25">立即打印</a >
            <a href="#contact" className="px-8 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition">联系客服</a >
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">我们的服务</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            { icon: "🖨️", label: "黑白打印" },
            { icon: "🌈", label: "彩印" },
            { icon: "📄", label: "论文装订" },
            { icon: "📋", label: "简历打印" },
            { icon: "🆔", label: "证件复印" },
            { icon: "📎", label: "扫描" },
          ].map((item) => (
            <div key={item.label} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-center">
              <div className="text-4xl">{item.icon}</div>
              <p className="mt-2 font-medium">{item.label}</p >
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">价格表</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "普通打印", price: "0.1元/页", desc: "黑白文档、学习资料", featured: false },
              { title: "彩印", price: "0.5元/页", desc: "彩色图片、海报、PPT", featured: false },
              { title: "装订", price: "5元/本", desc: "论文、报告、册子", featured: true },
            ].map((item) => (
              <div key={item.title} className={`p-8 rounded-3xl bg-white border ${item.featured ? 'border-blue-500 shadow-xl shadow-blue-200' : 'border-gray-200'} text-center`}>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-3xl font-bold text-blue-600">{item.price}</p >
                <p className="mt-1 text-gray-500 text-sm">{item.desc}</p >
                {item.featured && <span className="mt-3 inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">推荐</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">学生评价</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "张同学", major: "计算机科学", text: "速度快，质量好，毕业论文全靠它！" },
            { name: "李同学", major: "设计学院", text: "彩印效果非常棒，色彩还原准确。" },
            { name: "王同学", major: "商学院", text: "微信下单很方便，取件也很快。" },
          ].map((r) => (
            <div key={r.name} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <p className="text-gray-700">“{r.text}”</p >
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">{r.name[0]}</div>
                <div><p className="font-medium">{r.name}</p ><p className="text-xs text-gray-400">{r.major}</p ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">常见问题</h2>
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left font-medium flex justify-between items-center hover:bg-gray-50 transition"
              >
                <span>{item.q}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
              {openFaq === idx && (
                <div className="px-6 py-4 bg-gray-50 text-gray-600 border-t border-gray-200">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">联系我们</h2>
          <p className="text-gray-500 mb-10">扫码添加微信，随时下单</p >
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <div className="text-4xl">💬</div>
              <p className="font-medium mt-2">微信</p >
              <p className="text-sm text-gray-500">campus_print</p >
            </div>
            <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <div className="text-4xl">📞</div>
              <p className="font-medium mt-2">电话</p >
              <p className="text-sm text-gray-500">138-0000-0000</p >
            </div>
            <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <div className="text-4xl">📍</div>
              <p className="font-medium mt-2">地址</p >
              <p className="text-sm text-gray-500">学校东区食堂旁</p >
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 text-center text-sm text-gray-500 border-t border-gray-200">
        © 2026 校园印务 · 让打印更轻松
      </footer>
    </div>
  );
}
