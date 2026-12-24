
import React from "react";
import {
  Volume2,
  Pause,
  Play,
  RotateCcw,
  Loader2,
} from "lucide-react";

const SurahAudioControls = ({
  audio,
  disabled,
}) => {
  const {
    playingType,
    isPaused,
    audioLoading,
    surahSavedTime,
    handleToggleSurahAudio,
    handleResetSurahAudio,
  } = audio;

  const isPlaying = playingType === "surah" && !isPaused;
  const isLoading = playingType === "surah" && audioLoading;

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={handleToggleSurahAudio}
        disabled={disabled}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs ${
          isPlaying
            ? "bg-purple-900 text-white hover:bg-purple-800"
            : "bg-purple-50 text-purple-900 border border-purple-200 hover:bg-purple-100"
        }`}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : isPlaying ? (
          <Pause className="w-4 h-4" />
        ) : surahSavedTime > 0 ? (
          <Play className="w-4 h-4 fill-current" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}

        <span>
          {isLoading
            ? "লোড হচ্ছে..."
            : isPlaying
              ? "বিরতি দিন"
              : surahSavedTime > 0
                ? "চালিয়ে যান"
                : "সূরা শুনুন"}
        </span>
      </button>

      {(surahSavedTime > 0 || playingType === "surah") && (
        <button
          type="button"
          onClick={handleResetSurahAudio}
          title="শুরু থেকে শুনুন"
          aria-label="শুরু থেকে শুনুন"
          className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-purple-100 hover:text-purple-900 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export default SurahAudioControls;
