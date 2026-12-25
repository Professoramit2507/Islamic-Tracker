export const toBanglaNumber = (value) => {
  if (value === undefined || value === null) return "";
  const map = { 0: "০", 1: "১", 2: "২", 3: "৩", 4: "৪", 5: "৫", 6: "৬", 7: "৭", 8: "৮", 9: "৯" };
  return String(value).replace(/\d/g, (digit) => map[digit]);
};

export const getJSON = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
};

const getHadithNumber = (h) => h?.hadithnumber ?? h?.hadithNumber ?? h?.number;
const getSectionId = (h) => String(h?.reference?.book ?? h?.section ?? h?.book ?? "1");

import { BUKHARI_SECTIONS_BN } from "../Constans/bukhariSections";

export const extractSections = (arabic, collectionId) => {
  const metaSections =
    arabic?.metadata?.sections || arabic?.metadata?.section || arabic?.sections || [];
  const sectionDetails = arabic?.metadata?.section_detail || {};
  const allHadiths = arabic?.hadiths || [];

  let list = [];
  if (Array.isArray(metaSections)) {
    list = metaSections
      .map((s, i) => ({
        id: String(s.id ?? s.number ?? s.section ?? i + 1),
        title: s.name_bn || s.name || s.title || "",
      }))
      .filter((s) => !(s.id === "0" && !s.title.trim()));
  } else if (metaSections && typeof metaSections === "object") {
    list = Object.entries(metaSections)
      .filter(([id, title]) => !(String(id) === "0" && !String(title || "").trim()))
      .map(([id, title]) => ({
        id: String(id),
        title: typeof title === "string" ? title : title?.name || title?.title || "",
      }));
  }

  if (list.length === 0) {
    const ids = [...new Set(allHadiths.map(getSectionId))].filter((id) => id !== "0");
    list = ids.map((id) => ({ id, title: `অধ্যায় ${id}` }));
  }

  return list.map((section) => {
    const detail = sectionDetails?.[section.id];
    let first = detail?.hadithnumber_first ?? detail?.first ?? null;
    let last = detail?.hadithnumber_last ?? detail?.last ?? null;

    if (!first || !last) {
      const nums = allHadiths
        .filter((h) => getSectionId(h) === section.id)
        .map((h) => Number(getHadithNumber(h)))
        .filter(Boolean);
      if (nums.length) {
        first = Math.min(...nums);
        last = Math.max(...nums);
      }
    }

    const bnTitle =
      collectionId?.includes("bukhari") ? BUKHARI_SECTIONS_BN[section.id] : undefined;

    return {
      ...section,
      title: bnTitle || section.title || `অধ্যায় ${section.id}`,
      first,
      last,
    };
  });
};

export const mergeHadiths = (arabicHadiths, bengaliHadiths = []) => {
  const bnMap = new Map(
    bengaliHadiths.map((h) => [String(getHadithNumber(h)), h?.text || h?.bn || h?.hadith || ""])
  );

  return arabicHadiths.map((h) => {
    const number = getHadithNumber(h);
    return {
      number,
      arabic: h?.text || h?.arab || h?.hadith || "",
      bengali: bnMap.get(String(number)) || "",
    };
  });
};

export const filterBySection = (hadiths = [], sectionId) =>
  hadiths.filter((h) => getSectionId(h) === String(sectionId));