import React, { useMemo } from "react";
import Card from "./ui/Card";
import Button from "./ui/Button";

export default function QuizMC({ item, pool, onResult, showRom }: any) {
  const options = useMemo(() => {
    const opts = new Set([
      item.meaning_id || item.meaning_en || "Bahasa Korea",
    ]);
    while (opts.size < 4 && pool.length) {
      const r = pool[Math.floor(Math.random() * pool.length)];
      const m = r.meaning_id || r.meaning_en;
      if (m && m !== (item.meaning_id || item.meaning_en)) opts.add(m);
      if (opts.size > 10) break;
    }
    return Array.from(opts)
      .slice(0, 4)
      .sort(() => Math.random() - 0.5);
  }, [item, pool]);
  return (
    <Card className="p-4">
      <div className="font-medium text-gray-900 mb-2">
        Pilih arti yang benar untuk:
      </div>
      <div className="text-2xl font-semibold mb-4">
        {item.hangul || "한국어"}{" "}
        {showRom && (
          <span className="text-gray-500 text-base">
            ({item.hangul ? item.romanization : "han-gug-eo"})
          </span>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map((o) => (
          <Button
            key={o}
            onClick={() => onResult(o === (item.meaning_id || item.meaning_en))}
          >
            {o}
          </Button>
        ))}
      </div>
    </Card>
  );
}
