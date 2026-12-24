
import React from "react";
import {
  Volume2,
  Pause,
  Play,
  RotateCcw,
  Loader2,
  Headphones,
} from "lucide-react";

const SurahAudioControls = ({ audio, disabled }) => {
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
    <div className="flex items-center gap-2">

      {/* Main Surah Audio Button */}
      <button
        type="button"
        onClick={handleToggleSurahAudio}
        disabled={disabled}
        className={`
          group relative inline-flex items-center gap-2.5
          px-5 py-3 rounded-2xl
          text-sm font-bold text-white
          transition-all duration-300
          shadow-lg shadow-purple-900/20
          hover:shadow-xl hover:shadow-purple-900/30
          hover:-translate-y-0.5
          active:scale-95
          disabled:opacity-50 disabled:cursor-not-allowed
          disabled:hover:translate-y-0
          cursor-pointer overflow-hidden
          ${
            isPlaying
              ? "bg-linear-to-r from-slate-800 to-purple-950"
              : "bg-linear-to-r from-purple-800 via-purple-700 to-indigo-800 hover:from-purple-900 hover:to-indigo-900"
          }
        `}
      >
        {/* Background Effect */}
        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Icon */}
        <span className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-white/15 border border-white/20">
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : surahSavedTime > 0 ? (
            <Play className="w-4 h-4 fill-current" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </span>

        {/* Button Text */}
        <span className="relative flex flex-col items-start leading-tight">
          <span>
            {isLoading
              ? "লোড হচ্ছে..."
              : isPlaying
                ? "বিরতি দিন"
                : surahSavedTime > 0
                  ? "চালিয়ে যান"
                  : "সূরা শুনুন"}
          </span>

          <span className="text-[10px] font-medium text-purple-100/80 mt-1">
            {isPlaying
              ? "Audio Playing"
              : surahSavedTime > 0
                ? "Continue Listening"
                : "Listen to Full Surah"}
          </span>
        </span>

        {/* Headphone Decoration */}
        <Headphones className="relative w-4 h-4 ml-1 text-white/70" />
      </button>

      {/* Reset Button */}
      {(surahSavedTime > 0 || playingType === "surah") && (
        <button
          type="button"
          onClick={handleResetSurahAudio}
          disabled={disabled}
          title="শুরু থেকে শুনুন"
          aria-label="শুরু থেকে শুনুন"
          className="
            w-11 h-11 flex items-center justify-center
            rounded-xl
            bg-slate-50 border border-slate-200
            text-slate-500
            hover:bg-purple-50 hover:text-purple-800
            hover:border-purple-200
            transition-all duration-200
            active:scale-95
            disabled:opacity-50
            cursor-pointer
          "
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      )}

    </div>
  );
};

export default SurahAudioControls;
