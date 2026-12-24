import React from "react";
import { ArrowLeft } from "lucide-react";

import SurahAudioControls from "../Components/SurahAudioControls";

const SurahHeader = ({ surah, audio, onBack, disabled }) => {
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
        <SurahAudioControls audio={audio} disabled={disabled} />

        <div className="text-right">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-green-800 bg-green-50 border border-green-200 px-4 py-2 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            {surah.revelationType === "Meccan" ? "মাক্কী" : "মাদানী"}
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
