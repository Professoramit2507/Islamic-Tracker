import React, { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search, Volume2 } from "lucide-react";

export const CollectionList = ({ collections, onSelect }) => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const availableCount = useMemo(
    () => collections.filter((c) => Boolean(c.arabic)).length,
    [collections]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return collections.filter((c) => {
      const hasData = Boolean(c.arabic);
      if (filter === "app" && !hasData) return false;
      if (filter === "soon" && hasData) return false;
      if (!q) return true;
      return (
        c.bn.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.author.toLowerCase().includes(q) ||
        c.serial.includes(q)
      );
    });
  }, [collections, query, filter]);

  return (
    <section className="w-full py-2 sm:py-4">
      {/* Heading + Search + Filter */}
      <div className="mb-8 flex flex-col gap-5 border-b border-slate-200/80 pb-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              Hadith Collections
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
              হাদিস গ্রন্থসমূহ
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="গ্রন্থ বা প্রকাশনী খুঁজুন..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: `সকল (${collections.length})` },
            { id: "app", label: `পড়ুন ও শুনুন (${availableCount})` },
            { id: "soon", label: `শীঘ্রই আসছে (${collections.length - availableCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === tab.id
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Full-Page 34-Card Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((c) => {
          const hasData = Boolean(c.arabic);

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect(c)}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-900/5 active:scale-[0.99]"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${c.color}`}
              />

              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${c.color} font-serif text-sm font-bold text-white shadow-md transition-transform duration-300 group-hover:scale-105`}
                    >
                      {c.serial}
                    </div>

                    {hasData ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                        <Volume2 className="h-3 w-3" />
                        {c.bengali ? "আরবি • বাংলা" : "আরবি"}
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-700">
                        শীঘ্রই
                      </span>
                    )}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700">
                    <BookOpen className="h-3 w-3" />
                    {c.count} টি
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-[16px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-700">
                  {c.bn}
                </h3>
                <p className="mt-1 text-[11px] font-medium text-slate-400 line-clamp-1">
                  {c.en}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                <p className="truncate text-xs font-medium text-slate-500">
                  {c.author}
                </p>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
          <p className="font-serif text-lg font-bold text-slate-700">
            কোনো হাদিস গ্রন্থ পাওয়া যায়নি
          </p>
          <p className="mt-1 text-xs text-slate-400">
            অন্য নাম বা নম্বর দিয়ে আবার চেষ্টা করুন।
          </p>
        </div>
      )}
    </section>
  );
};
