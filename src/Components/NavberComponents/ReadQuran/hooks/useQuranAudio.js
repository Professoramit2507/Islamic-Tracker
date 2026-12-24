
import { useEffect, useRef, useState } from "react";

import {
  getStoredSurahProgress,
  saveSurahProgress,
} from "../utils/audioProgress";

const useQuranAudio = (selectedSurah) => {
  const audioRef = useRef(null);
  const activeSurahNumberRef = useRef(null);

  const [playingType, setPlayingType] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [playingAyahNumber, setPlayingAyahNumber] = useState(null);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState("");
  const [surahSavedTime, setSurahSavedTime] = useState(0);

  const persistCurrentSurahTime = () => {
    const audio = audioRef.current;
    const number = activeSurahNumberRef.current;

    if (audio && number && audio.currentTime > 0) {
      saveSurahProgress(number, audio.currentTime);
      setSurahSavedTime(audio.currentTime);
    }
  };

  const stopAudio = (preserveSurahProgress = true) => {
    const audio = audioRef.current;

    if (audio) {
      if (preserveSurahProgress && playingType === "surah") {
        persistCurrentSurahTime();
      }

      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }

    activeSurahNumberRef.current = null;
    setPlayingType(null);
    setIsPaused(false);
    setPlayingAyahNumber(null);
    setAudioLoading(false);
  };

useEffect(() => {
  if (!selectedSurah?.number) {
    setSurahSavedTime(0);
    return;
  }

  const progress = getStoredSurahProgress();

  setSurahSavedTime(
    progress[selectedSurah.number] || 0
  );
}, [selectedSurah?.number]);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;

      if (audio) {
        if (
          activeSurahNumberRef.current &&
          audio.currentTime > 0
        ) {
          saveSurahProgress(
            activeSurahNumberRef.current,
            audio.currentTime
          );
        }

        audio.pause();
        audio.removeAttribute("src");
      }
    };
  }, []);

  const getAudio = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }

    return audioRef.current;
  };

  const handleToggleSurahAudio = async () => {
    if (!selectedSurah) return;

    const number = selectedSurah.number;
    const url = `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${number}.mp3`;

    const audio = getAudio();

    if (playingType === "surah" && !isPaused) {
      audio.pause();
      persistCurrentSurahTime();
      setIsPaused(true);
      setAudioLoading(false);
      return;
    }

    if (
      playingType === "surah" &&
      isPaused &&
      audio.src === url
    ) {
      setAudioError("");
      setIsPaused(false);

      try {
        await audio.play();
      } catch {
        setIsPaused(true);
        setAudioError("অডিও চালু করা যায়নি।");
      }

      return;
    }

    stopAudio(false);

    setAudioError("");
    setAudioLoading(true);
    setPlayingType("surah");
    setIsPaused(false);

    activeSurahNumberRef.current = number;

    const resumeTime =
      getStoredSurahProgress()[number] || 0;

    audio.src = url;

    audio.onloadedmetadata = () => {
      if (resumeTime > 0 && resumeTime < audio.duration) {
        audio.currentTime = resumeTime;
      }
    };

    let lastSavedAt = 0;

    audio.ontimeupdate = () => {
      if (Date.now() - lastSavedAt > 2000) {
        lastSavedAt = Date.now();

        if (audio.currentTime > 0) {
          saveSurahProgress(number, audio.currentTime);
          setSurahSavedTime(audio.currentTime);
        }
      }
    };

    audio.onplaying = () => {
      setAudioLoading(false);
      setIsPaused(false);
    };

    audio.onended = () => {
      saveSurahProgress(number, 0);
      setSurahSavedTime(0);
      stopAudio(false);
    };

    audio.onerror = () => {
      stopAudio(false);
      setAudioError("অডিও লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।");
    };

    try {
      await audio.play();
    } catch {
      stopAudio(false);
      setAudioError("অডিও চালু করা যায়নি।");
    }
  };

  const handleResetSurahAudio = () => {
    if (!selectedSurah) return;

    if (playingType === "surah") {
      stopAudio(false);
    }

    saveSurahProgress(selectedSurah.number, 0);
    setSurahSavedTime(0);
  };

  const handleToggleAyahAudio = async (ayah) => {
    const url = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayah.globalNumber}.mp3`;

    if (
      playingType === "ayah" &&
      playingAyahNumber === ayah.number
    ) {
      stopAudio(false);
      return;
    }

    stopAudio(true);

    const audio = getAudio();

    setAudioError("");
    setAudioLoading(true);
    setPlayingType("ayah");
    setPlayingAyahNumber(ayah.number);

    audio.src = url;

    audio.onplaying = () => setAudioLoading(false);
    audio.onended = () => stopAudio(false);

    audio.onerror = () => {
      stopAudio(false);
      setAudioError("অডিও লোড করা যায়নি।");
    };

    try {
      await audio.play();
    } catch {
      stopAudio(false);
      setAudioError("অডিও চালু করা যায়নি।");
    }
  };

  return {
    playingType,
    isPaused,
    playingAyahNumber,
    audioLoading,
    audioError,
    surahSavedTime,
    stopAudio,
    handleToggleSurahAudio,
    handleResetSurahAudio,
    handleToggleAyahAudio,
  };
};

export default useQuranAudio;
