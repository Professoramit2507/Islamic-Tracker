import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Sparkles,
  ArrowLeft,
  Loader2,
  Volume2,
  Pause,
  Square,
  Play,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router";

const ReadQuran = () => {
  const [surahs, setSurahs] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [ayahs, setAyahs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingSurahs, setLoadingSurahs] = useState(true);

  const audioRef = useRef(null);
  const [playingType, setPlayingType] = useState(null); // "surah" | "ayah" | null
  const [playingAyahNumber, setPlayingAyahNumber] = useState(null);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState("");

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.onplaying = null;
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.removeAttribute("src");
    }
    setPlayingType(null);
    setPlayingAyahNumber(null);
    setAudioLoading(false);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.onplaying = null;
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.removeAttribute("src");
      }
    };
  }, []);

  const playAudio = async (src, type, ayahNumber = null) => {
    const isSameSurah = type === "surah" && playingType === "surah";
    const isSameAyah =
      type === "ayah" &&
      playingType === "ayah" &&
      playingAyahNumber === ayahNumber;

    if (isSameSurah || isSameAyah) {
      stopAudio();
      return;
    }

    stopAudio();
    setAudioError("");
    setAudioLoading(true);
    setPlayingType(type);
    setPlayingAyahNumber(ayahNumber);

    if (!audioRef.current) {
      audioRef.current = new Audio();
    }

    const audio = audioRef.current;
    audio.src = src;

    audio.onplaying = () => {
      setAudioLoading(false);
    };

    audio.onended = () => {
      stopAudio();
    };

    audio.onerror = () => {
      stopAudio();
      setAudioError("অডিও লোড করা যায়নি। অনুগ্রহ করে ইন্টারনেট সংযোগ পরীক্ষা করুন।");
    };

    try {
      await audio.play();
    } catch (err) {
      console.error("Audio playback failed:", err);
      stopAudio();
      setAudioError("অডিও চালু করা যায়নি।");
    }
  };

  const handleToggleSurahAudio = () => {
    if (!selectedSurah) return;
    const surahAudioUrl = `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${selectedSurah.number}.mp3`;
    playAudio(surahAudioUrl, "surah");
  };

  const handleToggleAyahAudio = (ayah) => {
    const ayahAudioUrl = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayah.globalNumber}.mp3`;
    playAudio(ayahAudioUrl, "ayah", ayah.number);
  };

  // ১. এপিআই থেকে ১১৪টি সূরার লিস্ট নিয়ে আসা
  useEffect(() => {
    fetch("https://api.alquran.cloud/v1/surah")
      .then((res) => res.json())
      .then((data) => {
        if (data.code === 200) setSurahs(data.data);
        setLoadingSurahs(false);
      })
      .catch((err) => {
        console.error("Error fetching surahs:", err);
        setLoadingSurahs(false);
      });
  }, []);

  // ২. নির্দিষ্ট সূরার আয়াতসমূহ লোড করা (আরবি এবং বাংলা অনুবাদ একসাথে)
  const handleSurahClick = async (surahNumber) => {
    stopAudio();
    setAudioError("");
    setLoading(true);
    try {
      // আরবি টেক্সট এবং বাংলা অনুবাদের জন্য দুটি আলাদা এপিআই কল একসাথে করা হচ্ছে
      const [arabicRes, banglaRes] = await Promise.all([
        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`),
        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/bn.bengali`),
      ]);

      const arabicData = await arabicRes.json();
      const banglaData = await banglaRes.json();

      if (arabicData.code === 200 && banglaData.code === 200) {
        // আরবি এবং বাংলা আয়াত কম্বাইন করা
        const combinedAyahs = arabicData.data.ayahs.map((ayah, index) => ({
          number: ayah.numberInSurah,
          globalNumber: ayah.number,
          arabic: ayah.text,
          bangla: banglaData.data.ayahs[index].text,
        }));

        setSelectedSurah(arabicData.data);
        setAyahs(combinedAyahs);
      }
    } catch (error) {
      console.error("Error fetching ayahs:", error);
    } finally {
      setLoading(false);
    }
  };

  // সার্চ ফিল্টারিং লজিক
  const filteredSurahs = surahs.filter(
    (surah) =>
      surah.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.englishNameTranslation
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      surah.number.toString() === searchTerm,
  );

  return (
    <div className="w-full bg-white rounded-3xl border border-purple-950/5 shadow-md p-5 sm:p-6 text-left min-h-125">
      <AnimatePresence mode="wait">
        {/* ভিউ ১: সূরার সূচীপত্র (লিস্ট ভিউ) */}
        {!selectedSurah ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <Link to="/quran-spiritual">
                 <span className="inline-flex items-center gap-1 bg-green-400 border border-purple-900/10 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-purple-950 tracking-wide">
                 Back</span>
                </Link>
               
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 bg-purple-950/5 border border-purple-900/10 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-purple-950 tracking-wide">
                  <Sparkles className="w-3 h-3 text-purple-600" /> পবিত্র
                  আল-কুরআন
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

            {loadingSurahs ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
                <span className="text-xs font-medium">সূরা লোড হচ্ছে...</span>
              </div>
            ) : (
              <div className="max-h-100 overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-3 scrollbar-thin scrollbar-thumb-purple-100--------------">
                {filteredSurahs.map((surah) => (
                  <button
                    key={surah.number}
                    onClick={() => handleSurahClick(surah.number)}
                    className="w-full p-3.5 bg-slate-50/60 hover:bg-purple-50/30 rounded-xl border border-slate-100 hover:border-purple-200 transition-all flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-950 font-mono font-bold text-xs flex items-center justify-center border border-purple-100/60 shrink-0">
                        {surah.number}
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-black text-slate-800 font-serif">
                          {surah.englishName}
                        </h4>
                        <p className="text-[11px] text-slate-400 font-medium">
                          অর্থ:{" "}
                          <span className="text-slate-500 italic">
                            {surah.englishNameTranslation}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-lg font-serif font-bold text-purple-950">
                        {surah.name}
                      </span>
                      <span className="block text-[9px] font-mono font-bold text-slate-400">
                        {surah.numberOfAyahs} Ayahs
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          /* ভিউ ২: সূরার ভেতরের আয়াত ভিউ (রিডিং মোড) */
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* ব্যাক বাটন, সূরা অডিও বাটন ও সূরার নাম */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <button
                onClick={() => {
                  stopAudio();
                  setAudioError("");
                  setSelectedSurah(null);
                  setAyahs([]);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-purple-900 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> ফিরে যান
              </button>

              <div className="flex items-center gap-3 ml-auto">
                <button
                  type="button"
                  onClick={handleToggleSurahAudio}
                  disabled={loading}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs ${
                    playingType === "surah"
                      ? "bg-purple-900 text-white hover:bg-purple-800"
                      : "bg-purple-50 text-purple-900 border border-purple-200 hover:bg-purple-100"
                  }`}
                >
                  {playingType === "surah" && audioLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : playingType === "surah" ? (
                    <Square className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span>
                    {playingType === "surah"
                      ? audioLoading
                        ? "লোড হচ্ছে..."
                        : "সূরা থামান"
                      : "সূরা শুনুন"}
                  </span>
                </button>

                <div className="text-right">
                  <h3 className="text-base font-black text-purple-950 font-serif">
                    {selectedSurah.englishName} ({selectedSurah.name})
                  </h3>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {selectedSurah.englishNameTranslation} •{" "}
                    {selectedSurah.revelationType === "Meccan"
                      ? "মাক্কী"
                      : "মাদানী"}
                  </p>
                </div>
              </div>
            </div>

            {audioError && (
              <div className="px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                {audioError}
              </div>
            )}

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
                <span className="text-xs font-medium">
                  আয়াতসমূহ লোড হচ্ছে...
                </span>
              </div>
            ) : (
              /* আয়াত স্ক্রোল এরিয়া */
              <div className="max-h-112.5 overflow-y-auto pr-2 space-y-6 scrollbar-thin">
                {/* বিসমিল্লাহ (সূরা তওবা বাদে সব সূরার শুরুতে দেখাবে) */}
                {selectedSurah.number !== 9 && (
                  <div className="text-center py-4 text-xl font-serif font-bold text-purple-950 border-b border-purple-50 bg-slate-50/40 rounded-xl">
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </div>
                )}

                {/* আয়াত লিস্ট */}
                {ayahs.map((ayah) => {
                  const isAyahPlaying =
                    playingType === "ayah" &&
                    playingAyahNumber === ayah.number;

                  return (
                    <div
                      key={ayah.number}
                      className={`p-4 rounded-xl border transition-all space-y-3 ${
                        isAyahPlaying
                          ? "border-purple-300 bg-purple-50/40"
                          : "border-slate-50 hover:border-purple-100/70 hover:bg-slate-50/30"
                      }`}
                    >
                      {/* আয়াত নম্বর এবং মূল আরবি টেক্সট */}
                      <div className="flex flex-row-reverse items-start gap-4 justify-between">
                        <div className="flex flex-col items-center gap-1.5 shrink-0 mt-1">
                          <div className="w-6 h-6 rounded-full bg-purple-50 text-purple-900 font-mono text-[10px] font-bold flex items-center justify-center border border-purple-100">
                            {ayah.number}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleAyahAudio(ayah)}
                            title={
                              isAyahPlaying
                                ? "আয়াত থামান"
                                : "আয়াত শুনুন"
                            }
                            aria-label={
                              isAyahPlaying
                                ? "আয়াত থামান"
                                : "আয়াত শুনুন"
                            }
                            className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                              isAyahPlaying
                                ? "bg-purple-900 text-white border-purple-900"
                                : "bg-white text-purple-800 border-purple-200 hover:bg-purple-100"
                            }`}
                          >
                            {isAyahPlaying && audioLoading ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : isAyahPlaying ? (
                              <Pause className="w-3 h-3" />
                            ) : (
                              <Play className="w-3 h-3 ml-0.5" />
                            )}
                          </button>
                        </div>
                        <p className="text-right text-xl font-serif font-bold text-slate-800 leading-relaxed tracking-wide select-none">
                          {/* যদি প্রথম আয়াত হয় এবং সূরা ফাতিহা বাদে অন্য সূরা হয়, তবে শুরুর বিসমিল্লাহ টেক্সটটুকু ট্রিম বা বাদ দেওয়া হয়েছে যাতে ডাবল না দেখায় */}
                          {selectedSurah.number !== 1 &&
                          selectedSurah.number !== 9 &&
                          ayah.number === 1
                            ? ayah.arabic
                                .replace(
                                  "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
                                  "",
                                )
                                .trim()
                            : ayah.arabic}
                        </p>
                      </div>

                      {/* বাংলা অনুবাদ */}
                      <div className="pt-2 border-t border-dashed border-slate-100">
                        <p className="text-xs text-slate-600 font-medium leading-relaxed">
                          <span className="text-purple-900/60 font-bold mr-1">
                            [{ayah.number}]
                          </span>{" "}
                          {ayah.bangla}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReadQuran;
