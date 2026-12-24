
import { useState } from "react";

const useAyahs = () => {
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [ayahs, setAyahs] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSurahClick = async (surahNumber) => {
    setLoading(true);
    setAyahs([]);

    try {
      const [arabicRes, banglaRes] = await Promise.all([
        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`),
        fetch(
          `https://api.alquran.cloud/v1/surah/${surahNumber}/bn.bengali`
        ),
      ]);

      if (!arabicRes.ok || !banglaRes.ok) {
        throw new Error("Failed to load ayahs");
      }

      const [arabicData, banglaData] = await Promise.all([
        arabicRes.json(),
        banglaRes.json(),
      ]);

      if (
        arabicData.code === 200 &&
        banglaData.code === 200
      ) {
        const combinedAyahs = arabicData.data.ayahs.map(
          (ayah, index) => ({
            number: ayah.numberInSurah,
            globalNumber: ayah.number,
            arabic: ayah.text,
            bangla: banglaData.data.ayahs[index]?.text || "",
          })
        );

        setSelectedSurah(arabicData.data);
        setAyahs(combinedAyahs);
      }
    } catch (error) {
      console.error("Ayah loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    selectedSurah,
    setSelectedSurah,
    ayahs,
    loading,
    handleSurahClick,
  };
};

export default useAyahs;
