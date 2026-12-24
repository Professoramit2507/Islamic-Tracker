
import React from "react";
import { Search, Sparkles, Loader2 } from "lucide-react";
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
      surah.englishNameTranslation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.number.toString() === searchTerm
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <Link to="/quran-spiritual">
            <span className="inline-flex items-center gap-1 bg-green-400 border border-purple-900/10 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-purple-950 tracking-wide">
              Back
            </span>
          </Link>
        </div>

        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 bg-purple-950/5 border border-purple-900/10 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-purple-950 tracking-wide">
            <Sparkles className="w-3 h-3 text-purple-600" />
            পবিত্র আল-কুরআন
          </div>

          <h3 className="text-lg font-serif font-black text-slate-800 tracking-tight">
            সূরা সূচীপত্র
          </h3>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />

          <input
            type="text"
            placeholder="সূরার নাম বা নম্বর দিয়ে খুঁজুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 focus:border-purple-900 focus:ring-1 focus:ring-purple-900 rounded-xl text-xs font-medium outline-hidden transition-all bg-slate-50/50"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-2">
          <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
          <span className="text-xs font-medium">
            সূরা লোড হচ্ছে...
          </span>
        </div>
      ) : (
        <div className="max-h-100 overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-3 scrollbar-thin scrollbar-thumb-purple-100">
          {filteredSurahs.length > 0 ? (
            filteredSurahs.map((surah) => (
              <SurahCard
                key={surah.number}
                surah={surah}
                onClick={onSurahClick}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-sm text-slate-400 py-10">
              কোনো সূরা পাওয়া যায়নি।
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default SurahList;
