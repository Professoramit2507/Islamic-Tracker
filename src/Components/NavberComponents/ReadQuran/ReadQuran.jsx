// import React, { useState } from "react";

// import SurahList from "./Components/SurahList";
// import SurahHeader from "./Components/SurahHeader";
// import AyahList from "./Components/AyahList";

// import useSurahs from "./hooks/useSurahs";
// import useAyahs from "./hooks/useAyahs";
// import useQuranAudio from "./hooks/useQuranAudio";

// const ReadQuran = () => {
//   const { surahs, loadingSurahs } = useSurahs();

//   const {
//     selectedSurah,
//     ayahs,
//     loading,
//     handleSurahClick,
//     setSelectedSurah,
//   } = useAyahs();

//   const audio = useQuranAudio(selectedSurah);

//   const [searchTerm, setSearchTerm] = useState("");

//   return (
//     <div className="w-full bg-white rounded-3xl border shadow-md p-5 sm:p-6">

//       {!selectedSurah ? (
//         <SurahList
//           surahs={surahs}
//           loading={loadingSurahs}
//           searchTerm={searchTerm}
//           setSearchTerm={setSearchTerm}
//           onSurahClick={handleSurahClick}
//         />
//       ) : (
//         <>
//           <SurahHeader
//             surah={selectedSurah}
//             audio={audio}
//             onBack={() => {
//               audio.stopAudio();
//               setSelectedSurah(null);
//             }}
//           />

//           <AyahList
//             ayahs={ayahs}
//             loading={loading}
//             selectedSurah={selectedSurah}
//             onPlayAyah={audio.handleToggleAyahAudio}
//             playingAyahNumber={audio.playingAyahNumber}
//             playingType={audio.playingType}
//             audioLoading={audio.audioLoading}
//           />
//         </>
//       )}

//     </div>
//   );
// };

// export default ReadQuran;










import React, { useState, useEffect, useRef } from "react";

import SurahList from "./Components/SurahList";
import SurahHeader from "./Components/SurahHeader";
import AyahList from "./Components/AyahList";

import useSurahs from "./hooks/useSurahs";
import useAyahs from "./hooks/useAyahs";
import useQuranAudio from "./hooks/useQuranAudio";

const STORAGE_KEY = "selectedSurahNumber";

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

  // Prevent multiple restoration attempts
  const restoreAttempted = useRef(false);

  // Restore previous Surah after reload
 useEffect(() => {
  if (loadingSurahs || restoreAttempted.current) return;

  restoreAttempted.current = true;

  const savedSurahNumber = localStorage.getItem(
    "selectedSurahNumber"
  );

  if (!savedSurahNumber) return;

  const previousSurah = surahs.find(
    (surah) => surah.number === Number(savedSurahNumber)
  );

  if (previousSurah) {
    handleSurahClick(previousSurah.number);
  } else {
    localStorage.removeItem("selectedSurahNumber");
  }
}, [surahs, loadingSurahs]);

  // Save selected Surah
 const handleSelectSurah = (surahNumber) => {
  localStorage.setItem(
    "selectedSurahNumber",
    surahNumber.toString()
  );

  handleSurahClick(surahNumber);
};

  // Back to Surah List
  const handleBackToSurahList = () => {
    audio.stopAudio();

    localStorage.removeItem(STORAGE_KEY);

    setSelectedSurah(null);
  };

  return (
    <div className="w-full bg-white rounded-3xl border shadow-md p-5 sm:p-6">

      {!selectedSurah ? (
        <SurahList
  surahs={surahs}
  loading={loadingSurahs}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  onSurahClick={handleSelectSurah}
/>
      ) : (
        <>
          <SurahHeader
            surah={selectedSurah}
            audio={audio}
            onBack={handleBackToSurahList}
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
