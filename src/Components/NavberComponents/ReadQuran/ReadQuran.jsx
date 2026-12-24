import React, { useState } from "react";

import SurahList from "./Components/SurahList";
import SurahHeader from "./Components/SurahHeader";
import AyahList from "./Components/AyahList";

import useSurahs from "./hooks/useSurahs";
import useAyahs from "./hooks/useAyahs";
import useQuranAudio from "./hooks/useQuranAudio";

const ReadQuran = () => {
  const { surahs, loadingSurahs } = useSurahs();

  const {
    selectedSurah,
    ayahs,
    loading,
    handleSurahClick,
    setSelectedSurah,
  } = useAyahs();

  const audio = useQuranAudio(selectedSurah);

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="w-full bg-white rounded-3xl border shadow-md p-5 sm:p-6">

      {!selectedSurah ? (
        <SurahList
          surahs={surahs}
          loading={loadingSurahs}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSurahClick={handleSurahClick}
        />
      ) : (
        <>
          <SurahHeader
            surah={selectedSurah}
            audio={audio}
            onBack={() => {
              audio.stopAudio();
              setSelectedSurah(null);
            }}
          />

          <AyahList
            ayahs={ayahs}
            loading={loading}
            selectedSurah={selectedSurah}
            onPlayAyah={audio.handleToggleAyahAudio}
            playingAyahNumber={audio.playingAyahNumber}
            playingType={audio.playingType}
            audioLoading={audio.audioLoading}
          />
        </>
      )}

    </div>
  );
};

export default ReadQuran;
