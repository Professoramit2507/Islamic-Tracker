import React from "react";
import { ArrowLeft, BookOpen, Library, Sparkles } from "lucide-react";

export const Header = ({ selectedCollection, onBack }) => {
  if (!selectedCollection) {
    return (
      <header className="relative overflow-hidden bg-gradient-to-br from-[#071426] via-[#102447] to-[#1e1b4b] text-white shadow-xl">
        {/* Decorative ambient glow & rings */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[110px]" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full border border-amber-300/15" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-[90px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:items-end">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-white/[0.07] px-4 py-1.5 text-xs font-medium text-amber-100 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>কুতুবে সিত্তাহ ও প্রসিদ্ধ হাদিস সংকলন</span>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                হাদিস শরীফ
              </h1>

              <p className="mx-auto mt-3 max-w-xl font-serif text-sm leading-relaxed text-blue-100/80 sm:text-base lg:mx-0">
                রাসুলুল্লাহ ﷺ এর পবিত্র বাণী, সুন্নাহ ও জীবনাদর্শ — আরবি মূল পাঠ, বাংলা অনুবাদ ও অডিওসহ সম্পূর্ণ ডিজিটাল গ্রন্থাগার।
              </p>
            </div>

            {/* Stats Strip */}
            <div className="grid w-full max-w-md grid-cols-3 gap-3 lg:w-auto lg:min-w-[380px]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-center backdrop-blur-md">
                <p className="font-serif text-2xl font-bold text-amber-300 sm:text-3xl">৩৪</p>
                <p className="mt-1 text-[11px] text-blue-100/75">হাদিস গ্রন্থ</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-center backdrop-blur-md">
                <p className="font-serif text-2xl font-bold text-emerald-300 sm:text-3xl">১০০+</p>
                <p className="mt-1 text-[11px] text-blue-100/75">হাজার হাদিস</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-center backdrop-blur-md">
                <div className="flex items-center justify-center text-sky-300">
                  <Library className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.6} />
                </div>
                <p className="mt-1.5 text-[11px] text-blue-100/75">আরবি • বাংলা</p>
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="relative overflow-hidden rounded-b-[32px] bg-gradient-to-br from-[#06142E] via-[#102B60] to-[#1D4ED8] px-5 pt-6 pb-8 text-white shadow-xl shadow-blue-950/20">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-5 -top-9 h-36 w-36 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-blue-400/10 blur-2xl" />

      <div className="relative mx-auto max-w-4xl">
        {/* Top Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onBack}
            aria-label="Go back"
            className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white/20 active:scale-90"
          >
            <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </button>

          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-2 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.8)]" />
            <span className="text-[10px] font-semibold tracking-[0.2em] text-blue-100">
              HADITH COLLECTION
            </span>
          </div>
        </div>

        {/* Collection Information */}
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.25em] text-blue-200/80">
              Islamic Library
            </p>

            <h1 className="font-serif text-2xl font-bold leading-snug tracking-wide text-white sm:text-3xl">
              {selectedCollection.bn}
            </h1>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-px w-7 bg-amber-300/80" />
              <p className="text-xs font-medium tracking-wide text-blue-100">
                {selectedCollection.author}
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 backdrop-blur-sm">
              <BookOpen className="h-4 w-4 text-amber-300" />
              <span className="text-sm font-semibold text-white">
                {selectedCollection.count}
              </span>
              <span className="text-xs text-blue-100">হাদিস</span>
            </div>
          </div>

          <div className="mb-1 hidden h-24 w-24 shrink-0 items-center justify-center rounded-[28px] border border-white/15 bg-white/[0.06] shadow-inner backdrop-blur-sm sm:flex">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-amber-300/40">
              <BookOpen className="h-8 w-8 text-amber-200" strokeWidth={1.3} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
