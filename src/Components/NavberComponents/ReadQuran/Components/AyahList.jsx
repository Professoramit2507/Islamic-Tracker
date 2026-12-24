
import React from "react";
import { Loader2 } from "lucide-react";

import AyahCard from "../Components/AyahCard";

const AyahList = ({
  ayahs,
  loading,
  selectedSurah,
  onPlayAyah,
  playingAyahNumber,
  playingType,
  audioLoading,
}) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-2">
        <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
        <span className="text-xs font-medium">
          আয়াতসমূহ লোড হচ্ছে...
        </span>
      </div>
    );
  }

  return (
    <div className="max-h-112.5 overflow-y-auto pr-2 space-y-6 scrollbar-thin">
      {selectedSurah.number !== 9 && (
        <div className="text-center py-4 text-xl font-serif font-bold text-purple-950 border-b border-purple-50 bg-slate-50/40 rounded-xl">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>
      )}

      {ayahs.map((ayah) => {
        const isPlaying =
          playingType === "ayah" &&
          playingAyahNumber === ayah.number;

        return (
          <AyahCard
            key={ayah.globalNumber}
            ayah={ayah}
            surahNumber={selectedSurah.number}
            isPlaying={isPlaying}
            audioLoading={audioLoading}
            onPlay={onPlayAyah}
          />
        );
      })}
    </div>
  );
};

export default AyahList;
