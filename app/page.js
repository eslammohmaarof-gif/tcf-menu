"use client";

import { useState } from "react";
import { restaurant, sections } from "../data/menu";

export default function Home() {
  const [zoomed, setZoomed] = useState(null);

  return (
    <main className="min-h-screen">
      {/* الشريط العلوي وشريط التنقل بين الأقسام */}
      <header className="sticky top-0 z-40 bg-[#8E0E14] text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt={`شعار ${restaurant.name}`}
              className="h-11 w-11 rounded-full bg-white object-contain p-0.5 shadow-md"
            />
            <span className="text-xl font-black text-[#F5A623]">{restaurant.name}</span>
          </div>
          <a href="#menu" className="rounded-full bg-[#E8432A] px-4 py-1.5 text-sm font-bold">
            المنيو
          </a>
        </div>
        <nav className="no-scrollbar overflow-x-auto border-t border-white/10">
          <ul className="mx-auto flex max-w-6xl gap-2 px-4 py-2">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="block rounded-full bg-white/10 px-3 py-1.5 text-sm transition hover:bg-[#F5A623] hover:text-[#8E0E14]"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* القسم الرئيسي */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#E8432A] via-[#F5A623] to-[#8E0E14] text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center fade-up">
          <img
            src="/logo.jpg"
            alt={`شعار ${restaurant.name}`}
            className="mx-auto h-44 w-44 rounded-full bg-white object-contain p-3 shadow-2xl ring-4 ring-white/60 md:h-60 md:w-60"
          />
          <p className="mt-6 text-sm tracking-[0.3em] opacity-90">أهلاً بكم</p>
          <h1 className="mt-2 text-5xl font-black md:text-7xl">{restaurant.name}</h1>
          <p className="mt-4 text-lg opacity-95">{restaurant.tagline}</p>
          <a
            href="#menu"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-bold text-[#E8432A] shadow-xl transition hover:scale-105"
          >
            استعراض المنيو
          </a>
        </div>
      </section>
      <div className="stripes" />

      {/* أقسام المنيو */}
      <section id="menu" className="mx-auto max-w-6xl space-y-16 px-4 py-12">
        {sections.map((sec) => (
          <div key={sec.id} id={sec.id} className="scroll-mt-40">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <h2 className="inline-block rounded-full bg-[#F5A623] px-6 py-2 text-2xl font-black text-[#8E0E14]">
                {sec.title}
              </h2>
              {sec.note && <span className="text-sm font-bold text-[#E8432A]">{sec.note}</span>}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sec.items.map((item) => (
                <Card key={item.name} item={item} onZoom={setZoomed} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <footer className="bg-[#8E0E14] px-4 py-10 text-center text-white">
        <p className="font-bold text-[#F5A623]">الأسعار بالريال السعودي (ر.س)</p>
        <p className="mt-2 text-sm opacity-80">
          الاحتياج اليومي للسعرات: الرجال 2500 · النساء 2100 · الأطفال 1500
        </p>
      </footer>

      {/* تكبير صورة المنتج */}
      {zoomed && (
        <div
          onClick={() => setZoomed(null)}
          className="fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div className="zoom-in w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="aspect-square w-full bg-[#FFE3B3]">
              {zoomed.image ? (
                <img src={zoomed.image} alt={zoomed.name} className="h-full w-full object-cover" />
              ) : (
                <Placeholder name={zoomed.name} />
              )}
            </div>
            <div className="p-5">
              <h3 className="text-xl font-black">{zoomed.name}</h3>
              <p className="mt-1 font-bold text-[#E8432A]">{zoomed.price} ر.س</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Card({ item, onZoom }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <button
        onClick={() => onZoom(item)}
        aria-label={`تكبير ${item.name}`}
        className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-[#FFE3B3] active:scale-[0.98] transition-transform"
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <Placeholder name={item.name} />
        )}
        {item.spicy && (
          <span className="absolute right-3 top-3 rounded-full bg-[#E8432A] px-2.5 py-1 text-xs font-bold text-white">
            🔥 حار
          </span>
        )}
      </button>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-snug">{item.name}</h3>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#E8432A] px-3 py-1 text-sm font-black text-white">
            {item.price} ر.س
          </span>
        </div>
        {item.desc && (
          <p className="mt-2 text-sm leading-relaxed text-[#8E0E14]/70">{item.desc}</p>
        )}
      </div>
    </article>
  );
}

function Placeholder({ name }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-[#FFE3B3] to-[#F5A623]/40 px-4 text-center">
      <span className="text-xs font-bold text-[#8E0E14]/70">صورة قريبًا</span>
      {name && <span className="text-sm font-black text-[#8E0E14]/80">{name}</span>}
    </div>
  );
}
