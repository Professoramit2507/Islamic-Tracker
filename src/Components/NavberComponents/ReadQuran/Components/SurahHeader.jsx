
import React from "react";
import { ArrowLeft } from "lucide-react";

import SurahAudioControls from "../Components/SurahAudioControls";

const SurahHeader = ({
  surah,
  audio,
  onBack,
  disabled,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-purple-900 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        ফিরে যান
      </button>

      <div className="flex items-center gap-3 ml-auto">
        <SurahAudioControls
          audio={audio}
          disabled={disabled}
        />

        <div className="text-right">
          <h3 className="text-base font-black text-purple-950 font-serif">
            {surah.englishName} ({surah.name})
          </h3>

          <p className="text-[11px] text-slate-400 font-medium">
            {surah.englishNameTranslation} •{" "}
            {surah.revelationType === "Meccan"
              ? "মাক্কী"
              : "মাদানী"}
          </p>
        </div>
      </div>

      {audio.audioError && (
        <div className="w-full px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
          {audio.audioError}
        </div>
      )}
    </div>
  );
};

export default SurahHeader;
