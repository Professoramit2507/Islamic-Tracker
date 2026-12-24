// import React from "react";
// import { Loader2, BookOpenCheck } from "lucide-react";

// import AyahCard from "../Components/AyahCard";

// const AyahList = ({
//   ayahs,
//   loading,
//   selectedSurah,
//   onPlayAyah,
//   playingAyahNumber,
//   playingType,
//   audioLoading,
// }) => {
//   if (loading) {
//     return (
//       <div className="bg-white rounded-3xl border border-purple-100 shadow-lg shadow-purple-950/5 flex flex-col items-center justify-center py-24 text-slate-400 gap-3">
//         <div className="p-3 rounded-2xl bg-purple-50 text-purple-700">
//           <Loader2 className="w-7 h-7 animate-spin" />
//         </div>
//         <span className="text-sm font-medium text-slate-500">
//           আয়াতসমূহ লোড হচ্ছে...
//         </span>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-3xl border border-purple-100 shadow-xl shadow-purple-950/5 p-4 sm:p-6 md:p-7 space-y-5">
//       {/* Top Info Strip */}
//       <div className="flex items-center justify-between border-b border-slate-100 pb-4">
//         <div className="flex items-center gap-2">
//           <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-xs font-semibold text-purple-900">
//             <BookOpenCheck className="w-3.5 h-3.5 text-purple-600" />
//             মোট {ayahs.length} টি আয়াত
//           </span>
//         </div>
//         <span className="text-xs font-medium text-slate-400">
//           সূরা নং {selectedSurah?.number}
//         </span>
//       </div>

//       {/* Scrollable Ayah Container */}
//       <div className="max-h-140 overflow-y-auto pr-2 space-y-4">
//         {/* Ayah Cards */}
//         <div className="space-y-4 pt-1">
//           {ayahs.map((ayah) => {
//             const isPlaying =
//               playingType === "ayah" && playingAyahNumber === ayah.number;

//             return (
//               <AyahCard
//                 key={ayah.globalNumber}
//                 ayah={ayah}
//                 surahNumber={selectedSurah.number}
//                 isPlaying={isPlaying}
//                 audioLoading={audioLoading}
//                 onPlay={onPlayAyah}
//               />
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AyahList;













import React from "react";
import { Loader2, BookOpenCheck } from "lucide-react";

import AyahCard from "../Components/AyahCard";

const AyahList = ({
  ayahs,
  loading,
  selectedSurah,
  onPlayAyah,
  playingAyahNumber,
  playingType,
  audioLoading,
}) => {
  if (loading) {
    return (
      <div className="bg-white rounded-3xl border border-purple-100 shadow-lg shadow-purple-950/5 flex flex-col items-center justify-center py-24 text-slate-400 gap-3">
        <div className="p-3 rounded-2xl bg-purple-50 text-purple-700">
          <Loader2 className="w-7 h-7 animate-spin" />
        </div>

        <span className="text-sm font-medium text-slate-500">
          আয়াতসমূহ লোড হচ্ছে...
        </span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-purple-100 shadow-xl shadow-purple-950/5 p-4 sm:p-6 md:p-7 space-y-5">

      {/* Surah Header */}
      <div className="text-center space-y-2 pb-5 border-b border-purple-100">

        <h2 className="text-xl sm:text-2xl font-bold text-purple-900">
          {selectedSurah?.englishName}
        </h2>


        {selectedSurah?.arabicName && (
          <p className="text-2xl font-serif text-slate-800">
            {selectedSurah.arabicName}
          </p>
        )}

        <div className="flex items-center justify-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-xs font-semibold text-purple-900">
            <BookOpenCheck className="w-3.5 h-3.5 text-purple-600" />
            মোট {ayahs.length} টি আয়াত
          </span>

          <span className="text-xs font-medium text-fuchsia-700">
            সূরা নং {selectedSurah?.number}
          </span>
        </div>
      </div>

      {/* Scrollable Ayah Container */}
      <div className="max-h-140 overflow-y-auto pr-2 space-y-4">

        <div className="space-y-4 pt-1">
          {ayahs.map((ayah) => {
            const isPlaying =
              playingType === "ayah" &&
              playingAyahNumber === ayah.number;

            return (
              <AyahCard
                key={ayah.globalNumber}
                ayah={ayah}
                surahNumber={selectedSurah.number}
                isPlaying={isPlaying}
                audioLoading={audioLoading}
                onPlay={onPlayAyah}
              />
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default AyahList;
