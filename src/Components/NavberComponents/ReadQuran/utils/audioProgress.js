
const SURAH_PROGRESS_KEY = "quran_surah_audio_progress";

export const getStoredSurahProgress = () => {
  try {
    return JSON.parse(
      localStorage.getItem(SURAH_PROGRESS_KEY) || "{}"
    );
  } catch {
    return {};
  }
};

export const saveSurahProgress = (surahNumber, time) => {
  try {
    const progress = getStoredSurahProgress();

    if (time > 0) {
      progress[surahNumber] = time;
    } else {
      delete progress[surahNumber];
    }

    localStorage.setItem(
      SURAH_PROGRESS_KEY,
      JSON.stringify(progress)
    );
  } catch {
    // Ignore storage errors
  }
};
