import { useEffect, useState } from "react";

export default function useSettings() {
  const [showRom, setShowRom] = useState<boolean>(true);
  const [ttsRate, setTtsRate] = useState<number>(0.95);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const storedShowRom = window.localStorage.getItem("showRom");
      const storedTtsRate = window.localStorage.getItem("ttsRate");

      if (storedShowRom !== null) setShowRom(storedShowRom !== "0");
      if (storedTtsRate !== null) {
        const parsed = Number(storedTtsRate);
        if (Number.isFinite(parsed)) setTtsRate(parsed);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem("showRom", showRom ? "1" : "0");
    } catch {}
  }, [showRom]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem("ttsRate", String(ttsRate));
    } catch {}
  }, [ttsRate]);

  return { showRom, setShowRom, ttsRate, setTtsRate };
}
