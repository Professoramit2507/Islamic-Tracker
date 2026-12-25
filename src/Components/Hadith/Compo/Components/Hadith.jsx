import React from "react";
import { COLLECTIONS } from "../Constans/hadithData";
import { useHadithAudio } from "../hooks/useHadithAudio";
import { useHadithData } from "../hooks/useHadithData";
import { Header } from "./Header";
import { CollectionList } from "./CollectionList";
import { SectionList } from "./SectionList";
import { HadithList } from "./HadithList";
import { LoadingSpinner } from "./LoadingSpinner";
import { ErrorMessage } from "./ErrorMessage";

const HadithDemo = () => {
  const {
    playingHadithId,
    audioLoading,
    audioError,
    handleToggleHadithAudio,
    handleToggleBanglaAudio,
    stopAudio,
  } = useHadithAudio();

  const {
    selectedCollection,
    selectedSection,
    loading,
    error,
    search,
    setSearch,
    sectionSearch,
    setSectionSearch,
    visibleSections,
    visibleHadiths,
    loadCollection,
    handleSelectSection,
    handleBack,
  } = useHadithData(stopAudio);

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-slate-700 pb-24">
      <Header selectedCollection={selectedCollection} onBack={handleBack} />

      <main
        className={`mx-auto px-4 sm:px-6 lg:px-10 ${
          selectedCollection ? "mt-6 max-w-4xl" : "mt-8 max-w-7xl"
        }`}
      >
        {loading && <LoadingSpinner />}
        {error && !loading && <ErrorMessage message={error} />}

        {!loading && !selectedCollection && (
          <CollectionList collections={COLLECTIONS} onSelect={loadCollection} />
        )}

        {!loading && !error && selectedCollection && !selectedSection && (
          <SectionList
            selectedCollection={selectedCollection}
            sections={visibleSections}
            sectionSearch={sectionSearch}
            setSectionSearch={setSectionSearch}
            onSelectSection={handleSelectSection}
          />
        )}

        {!loading && !error && selectedCollection && selectedSection && (
          <HadithList
            selectedSection={selectedSection}
            selectedCollection={selectedCollection}
            hadiths={visibleHadiths}
            search={search}
            setSearch={setSearch}
            playingHadithId={playingHadithId}
            audioLoading={audioLoading}
            audioError={audioError}
            onPlayAudio={handleToggleHadithAudio}
            onPlayBangla={handleToggleBanglaAudio}
            loading={loading}
          />
        )}
      </main>
    </div>
  );
};

export default HadithDemo;
