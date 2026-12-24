
import { useEffect, useState } from "react";

const useSurahs = () => {
  const [surahs, setSurahs] = useState([]);
  const [loadingSurahs, setLoadingSurahs] = useState(true);

  useEffect(() => {
    let active = true;

    fetch("https://api.alquran.cloud/v1/surah")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch surahs");
        return res.json();
      })
      .then((data) => {
        if (active && data.code === 200) {
          setSurahs(data.data);
        }
      })
      .catch((error) => {
        console.error("Surah loading error:", error);
      })
      .finally(() => {
        if (active) setLoadingSurahs(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { surahs, loadingSurahs };
};

export default useSurahs;
