import { useMemo, useState } from "react";
import { API } from "../Constans/hadithData";
import { extractSections, filterBySection, getJSON, mergeHadiths } from "../utils/helpers";

export const useHadithData = (stopAudio) => {
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [arabicData, setArabicData] = useState(null);
  const [bengaliData, setBengaliData] = useState(null);
  const [sections, setSections] = useState([]);
  const [hadiths, setHadiths] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sectionSearch, setSectionSearch] = useState("");

  const resetSearch = () => {
    setError("");
    setSearch("");
    setSectionSearch("");
  };

  const loadCollection = async (collection) => {
    stopAudio();
    resetSearch();
    setSelectedCollection(collection);
    setSelectedSection(null);
    setArabicData(null);
    setBengaliData(null);
    setSections([]);
    setHadiths([]);

    if (!collection.arabic) {
      setError("এই গ্রন্থের ডাটাবেস এখনো যুক্ত করা হয়নি। শীঘ্রই যুক্ত করা হবে।");
      return;
    }

    setLoading(true);

    try {
      const [arabic, bengali] = await Promise.all([
        getJSON(`${API}/editions/${collection.arabic}.min.json`),
        collection.bengali
          ? getJSON(`${API}/editions/${collection.bengali}.min.json`).catch(() => null)
          : Promise.resolve(null),
      ]);
      setArabicData(arabic);
      setBengaliData(bengali);
      setSections(extractSections(arabic, collection.id));
    } catch (err) {
      console.error(err);
      setError("হাদিসের তথ্য লোড করা যাচ্ছে না।");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSection = async (section) => {
    stopAudio();
    setLoading(true);
    setError("");
    setSelectedSection(section);
    setSearch("");

    try {
      const arabicSection = await getJSON(
        `${API}/editions/${selectedCollection.arabic}/sections/${section.id}.json`
      ).catch(() => null);

      const arabicHadiths = arabicSection?.hadiths?.length
        ? arabicSection.hadiths
        : filterBySection(arabicData?.hadiths, section.id);

      setHadiths(mergeHadiths(arabicHadiths, bengaliData?.hadiths));
    } catch (err) {
      console.error(err);
      setError("এই অধ্যায়ের হাদিস লোড করতে সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    stopAudio();
    resetSearch();

    if (selectedSection) {
      setSelectedSection(null);
      setHadiths([]);
      return;
    }

    if (selectedCollection) {
      setSelectedCollection(null);
      setArabicData(null);
      setBengaliData(null);
      setSections([]);
      setHadiths([]);
    }
  };

  const visibleSections = useMemo(() => {
    const q = sectionSearch.toLowerCase().trim();
    if (!q) return sections;
    return sections.filter(
      (s) => String(s.id).includes(q) || String(s.title || "").toLowerCase().includes(q)
    );
  }, [sections, sectionSearch]);

  const visibleHadiths = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return hadiths;
    return hadiths.filter(
      (h) =>
        String(h.number).includes(q) ||
        String(h.bengali || "").toLowerCase().includes(q) ||
        String(h.arabic || "").includes(q)
    );
  }, [hadiths, search]);

  return {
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
  };
};
