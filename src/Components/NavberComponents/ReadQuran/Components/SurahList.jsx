import React from "react";
import { Search, Sparkles, Loader2, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import SurahCard from "../Components/SurahCard";

const SurahList = ({
  surahs,
  loading,
  searchTerm,
  setSearchTerm,
  onSurahClick,
}) => {
  const filteredSurahs = surahs.filter(
    (surah) =>
      surah.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.englishNameTranslation
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      surah.number.toString() === searchTerm
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Dark Purple Hero Header (Same as Image) */}
      <div className="relative bg-linear-to-b from-[#0b061d] via-[#310a5d] to-[#1a0b3b] text-white pt-10 pb-24 px-4 overflow-hidden">
        {/* Subtle Center Glow */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-62.5 bg-purple-600/30 blur-[100px] rounded-full" />

        {/* Back Button */}
        <div className="relative max-w-5xl mx-auto mb-6">
          <Link
            to="/quran-spiritual"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-purple-100 bg-white/10 border border-white/15 hover:bg-white/20 backdrop-blur-sm transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            ফিরে যান
          </Link>
        </div>

        {/* Center Text Content */}
        <div className="relative max-w-3xl mx-auto text-center space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-200/80">
            The Holy Quran
          </p>

          <div>
            <span className="inline-flex items-center gap-1.5 bg-purple-900/50 border border-purple-400/30 px-3.5 py-1 rounded-full text-xs font-medium text-purple-100 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              পবিত্র আল-কুরআন
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
            সূরা সূচীপত্র
          </h2>

          <p className="text-sm md:text-base text-purple-200/85 font-normal">
            ১১৪টি সূরা পড়ুন, খুঁজুন এবং অর্থসহ অনুধাবন করুন
          </p>
        </div>
      </div>

      {/* Overlapping White Content Card */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 -mt-12">
        <div className="bg-white rounded-3xl shadow-xl shadow-purple-950/10 border border-purple-100 p-5 md:p-7 space-y-6">
          {/* Top Bar: Total Count & Search Input */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-center gap-2.5">
              <span className="px-3.5 py-1.5 rounded-full bg-[#4c1d95] text-white text-xs font-semibold">
                মোট {filteredSurahs.length} টি সূরা
              </span>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="text-xs font-medium text-purple-700 hover:underline"
                >
                  রিসেট
                </button>
              )}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="সূরার নাম বা নম্বর দিয়ে খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-full text-sm text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-purple-700 focus:ring-2 focus:ring-purple-700/20 outline-none transition-all"
              />
            </div>
          </div>

          {/* Surah Grid / Loading State */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-3">
              <Loader2 className="w-7 h-7 animate-spin text-purple-700" />
              <span className="text-sm font-medium text-slate-500">
                সূরা লোড হচ্ছে...
              </span>
            </div>
          ) : (
            <div className="max-h-130 overflow-y-auto pr-1.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredSurahs.length > 0 ? (
                filteredSurahs.map((surah) => (
                  <SurahCard
                    key={surah.number}
                    surah={surah}
                    onClick={onSurahClick}
                  />
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-16 text-center bg-purple-50/40 rounded-2xl border border-dashed border-purple-200">
                  <Search className="w-8 h-8 text-purple-300 mb-2" />
                  <p className="text-sm font-medium text-slate-700">
                    কোনো সূরা পাওয়া যায়নি
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    অন্য কোনো নাম বা নম্বর দিয়ে চেষ্টা করুন
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SurahList;