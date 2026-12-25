import { useEffect, useRef, useState } from "react";
import { cleanTextForSpeech } from "../utils/textUtils";

const AUDIO_BASE = "https://media.hadith.to/hadith-to/audio";

const splitBengaliChunks = (rawText, maxLength = 160) => {
  if (!rawText) return [];
  const sentences = rawText
    .split(/(?<=[।?!;\n,])/g)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks = [];
  let current = "";
  for (const part of sentences) {
    if (!current) current = part;
    else if ((current + " " + part).length <= maxLength) current += " " + part;
    else {
      chunks.push(current);
      current = part;
    }
  }
  if (current) chunks.push(current);

  return chunks.flatMap((chunk) => {
    if (chunk.length <= maxLength) return [chunk];
    const words = chunk.split(/\s+/);
    const sub = [];
    let buf = "";
    for (const w of words) {
      if ((buf + " " + w).trim().length <= maxLength) buf = (buf + " " + w).trim();
      else {
        if (buf) sub.push(buf);
        buf = w;
      }
    }
    if (buf) sub.push(buf);
    return sub;
  });
};

const getBnUrl = (chunk, attempt) =>
  attempt === 0
    ? `/api/tts?text=${encodeURIComponent(chunk)}`
    : `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(
        chunk
      )}&tl=bn&client=tw-ob`;

const pickBestBengaliVoice = () => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const bnVoices = voices.filter((v) => v.lang?.toLowerCase().startsWith("bn"));
  return (
    bnVoices.find((v) => /natural|neural|online|google/i.test(v.name)) ||
    bnVoices.find((v) => v.lang?.toLowerCase() === "bn-bd") ||
    bnVoices[0] ||
    null
  );
};

export const useHadithAudio = () => {
  const audioRef = useRef(null);
  const preloadedRef = useRef({ index: -1, audio: null });
  const runIdRef = useRef(0);

  const [playingHadithId, setPlayingHadithId] = useState(null);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState("");

  useEffect(() => {
    if (typeof document !== "undefined") {
      let meta = document.querySelector('meta[name="referrer"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "referrer";
        meta.content = "no-referrer";
        document.head.appendChild(meta);
      } else {
        meta.content = "no-referrer";
      }
    }
  }, []);

  const stopAudio = () => {
    runIdRef.current += 1;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    if (preloadedRef.current.audio) {
      preloadedRef.current.audio.removeAttribute("src");
      preloadedRef.current = { index: -1, audio: null };
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingHadithId(null);
    setAudioLoading(false);
    setAudioError("");
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  // Human-recorded Arabic MP3 (media.hadith.to)
  const handleToggleHadithAudio = async (audioSlug, hadithNumber, playId) => {
    if (!audioSlug || hadithNumber == null) return;
    if (playingHadithId === playId) {
      stopAudio();
      return;
    }
    stopAudio();

    if (!audioRef.current) audioRef.current = new Audio();
    const audio = audioRef.current;
    const url = `${AUDIO_BASE}/${audioSlug}/${Math.floor(Number(hadithNumber))}.mp3`;

    setAudioError("");
    setAudioLoading(true);
    setPlayingHadithId(playId);

    audio.src = url;
    audio.playbackRate = 1;
    audio.onplaying = () => setAudioLoading(false);
    audio.onended = () => stopAudio();
    audio.onerror = () => {
      setAudioLoading(false);
      setPlayingHadithId(null);
      setAudioError("এই হাদিসের আরবি অডিও রেকর্ড পাওয়া যায়নি।");
    };

    try {
      await audio.play();
    } catch {
      setAudioLoading(false);
      setPlayingHadithId(null);
      setAudioError("অডিও চালু করা যায়নি।");
    }
  };

  // Bengali voice playback
  const handleToggleBanglaAudio = (text, playId) => {
    if (playingHadithId === playId) {
      stopAudio();
      return;
    }
    stopAudio();

    const cleanText = cleanTextForSpeech(text);
    if (!cleanText) return;

    const chunks = splitBengaliChunks(cleanText);
    if (!chunks.length) return;

    const currentRunId = runIdRef.current;
    setAudioError("");
    setAudioLoading(true);
    setPlayingHadithId(playId);

    const preloadNext = (nextIndex) => {
      if (nextIndex >= chunks.length) return;
      const a = new Audio(getBnUrl(chunks[nextIndex], 0));
      a.preload = "auto";
      a.playbackRate = 0.94;
      preloadedRef.current = { index: nextIndex, audio: a };
    };

    const playSpeechFallback = () => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setAudioLoading(false);
        setPlayingHadithId(null);
        return;
      }
      setAudioLoading(false);
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      const voice = pickBestBengaliVoice();
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || "bn-BD";
      utterance.rate = 0.9;
      utterance.pitch = 0.98;
      utterance.onend = () => {
        if (runIdRef.current === currentRunId) setPlayingHadithId(null);
      };
      utterance.onerror = () => {
        if (runIdRef.current === currentRunId) setPlayingHadithId(null);
      };
      window.speechSynthesis.speak(utterance);
    };

    const playChunk = (index, attempt = 0) => {
      if (runIdRef.current !== currentRunId) return;
      if (index >= chunks.length) {
        stopAudio();
        return;
      }

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      const usePreloaded = attempt === 0 && preloadedRef.current.index === index;
      const audio = usePreloaded ? preloadedRef.current.audio : new Audio();
      if (usePreloaded) preloadedRef.current = { index: -1, audio: null };
      else audio.src = getBnUrl(chunks[index], attempt);

      audio.playbackRate = 0.94;
      audio.onplaying = () => setAudioLoading(false);
      audio.onended = () => playChunk(index + 1, 0);
      audio.onerror = () => {
        if (runIdRef.current !== currentRunId) return;
        if (attempt === 0) playChunk(index, 1);
        else playSpeechFallback();
      };

      audioRef.current = audio;
      preloadNext(index + 1);

      const p = audio.play();
      if (p !== undefined) {
        p.catch(() => {
          if (runIdRef.current !== currentRunId) return;
          if (attempt === 0) playChunk(index, 1);
          else playSpeechFallback();
        });
      }
    };

    playChunk(0, 0);
  };

  return {
    playingHadithId,
    audioLoading,
    audioError,
    handleToggleHadithAudio,
    handleToggleBanglaAudio,
    stopAudio,
  };
};
