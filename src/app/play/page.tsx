"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Volume2,
  Play,
  Pause,
  Info,
  Settings,
  Upload,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import useSettings from "@/hooks/useSettings";
import { speakKorean } from "@/utils/speech";
import FlashCard from "@/components/FlashCard";
import QuizMC from "@/components/QuizMC";
import QuizFill from "@/components/QuizFill";
import Modal from "@/components/Modal";
import { getCards } from "@/lib/handlers/card/card";
import type { VocabCard, VocabLevel } from "@/types";
import { useTheme } from "@/hooks/useTheme";
import ThemeToggle from "@/components/ThemeToggle";

export default function AppPatched({ data = [] }) {
  const [loading, setLoading] = useState<boolean>(true);
  const [level, setLevel] = useState<VocabLevel>("beginner");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState("cards");
  const [showAbout, setShowAbout] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [items, setItems] = useState<VocabCard[]>(data as VocabCard[]);
  const theme = useTheme();

  const settings = useSettings();
  const list = useMemo(
    () => items.filter((x) => x.level === level),
    [items, level]
  );
  const cur = list[index] || list[0] || ({} as VocabCard);

  function speakNow() {
    if (cur?.hangul) {
      speakKorean(cur.hangul, settings.ttsRate);
    }
  }

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [level]);

  // Fetch cards for the selected level
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const fetched = await getCards({ level: level as VocabLevel });
        if (!cancelled && Array.isArray(fetched)) {
          setItems(fetched as VocabCard[]);
        }
      } catch {
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [level]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      speakNow();
      setIndex((i) => (i + 1) % Math.max(1, list.length));
    }, 2500);
    return () => clearInterval(t);
  }, [playing, cur?.hangul, list.length, settings.ttsRate]);

  const fileRef = React.useRef<HTMLInputElement | null>(null);

  const onFile = async (f: File) => {
    const text = await f.text();
    const rows = text.split(/\r?\n/);
    try {
      const json = JSON.parse(text);
      if (Array.isArray(json)) {
        setItems(json as VocabCard[]);
        return;
      }
    } catch {}
    const header = (rows.shift() as string).split(",");
    const idx = {
      id: header.indexOf("id"),
      level: header.indexOf("level"),
      hangul: header.indexOf("hangul"),
      romanization: header.indexOf("romanization"),
      meaning_id: header.indexOf("meaning_id"),
      meaning_en: header.indexOf("meaning_en"),
      example_ko: header.indexOf("example_ko"),
      example_id: header.indexOf("example_id"),
      example_en: header.indexOf("example_en"),
    };
    const dataRows: VocabCard[] = rows
      .filter((r: string) => r.trim().length)
      .map((r: string) => {
        const cols = r.split(",");
        return {
          id: cols[idx.id] || String(Math.random()),
          level: (cols[idx.level] || "beginner").toLowerCase(),
          hangul: cols[idx.hangul] || "",
          romanization: cols[idx.romanization] || null,
          meaning_id: cols[idx.meaning_id] || null,
          meaning_en: cols[idx.meaning_en] || null,
          example_ko: cols[idx.example_ko] || null,
          example_id: cols[idx.example_id] || null,
          example_en: cols[idx.example_en] || null,
          image_path: null,
          is_active: true,
        } as VocabCard;
      })
      .filter((x: VocabCard) => x.hangul);
    setItems(dataRows);
  };

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <header className="sticky top-0 z-20 px-4">
        <div className="neo-surface neo-border max-w-6xl mx-auto my-3 px-4 py-3 rounded-[var(--radius-lg)]">
          <div className="flex flex-col lg:flex-row items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="neo-iconbtn" aria-hidden>
                <BookOpen size={18} />
              </div>
              <div className="font-semibold">Korean Flashcards</div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <Button onClick={() => setShowAbout(true)} className="!px-3">
                <Info size={16} />
                About
              </Button>
              <Button onClick={() => setShowSettings(true)} className="!px-3">
                <Settings size={16} />
                Settings
              </Button>
              <Button
                onClick={() => fileRef.current?.click()}
                className="!px-3"
              >
                <Upload size={16} />
                Import CSV/JSON
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept=".csv,.json"
                hidden
                onChange={(e) =>
                  e.target.files?.[0] && onFile(e.target.files[0])
                }
              />

              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-4 pb-10 space-y-6">
        {/* CONTROL BAR */}
        <Card className="p-4">
          <div className="flex lg:flex-row flex-col gap-3 items-center">
            {/* Level */}
            <div className="flex items-center gap-2 w-full lg:w-auto">
              <div className="text-[color:var(--muted)] text-sm">Level</div>
              <Select
                value={level}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setLevel(e.target.value as VocabLevel)
                }
                className="w-full lg:w-auto"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </Select>
            </div>

            {/* Mode */}
            <div className="flex items-center gap-2 w-full lg:w-auto">
              <div className="text-[color:var(--muted)] text-sm">Mode</div>
              <Select
                value={mode}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setMode(e.target.value)
                }
                className="w-full lg:w-auto"
              >
                <option value="cards">Flash Cards</option>
                <option value="quiz-mc">Quiz: Multiple Choice</option>
                <option value="quiz-fill">Quiz: Fill in the Blank</option>
              </Select>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 w-full lg:w-auto">
              <Button
                onClick={() => setPlaying((p) => !p)}
                className="w-full lg:w-auto"
              >
                {playing ? (
                  <span className="inline-flex items-center gap-2">
                    <Pause size={16} /> Stop Auto
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <Play size={16} /> Auto Play
                  </span>
                )}
              </Button>

              <Button onClick={speakNow} className="w-full lg:w-auto">
                <span className="inline-flex items-center gap-2">
                  <Volume2 size={16} />
                  Pronounce
                </span>
              </Button>
            </div>

            {/* Counter */}
            <div className="ml-auto flex items-center gap-2">
              <div className="neo-surface-sm neo-border px-3 py-2 rounded-[var(--radius-md)] text-sm">
                Cards in level:{" "}
                <span className="font-medium">{list.length || 0}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* CONTENT */}
        {loading ? (
          <div className="w-full h-full animate-pulse min-h-80 bg-primary/5 rounded-lg"></div>
        ) : (
          cur.hangul &&
          (mode === "cards" ? (
            <FlashCard
              item={cur}
              flipped={flipped}
              onFlip={() => setFlipped((f) => !f)}
              onSpeak={speakNow}
              showRom={settings.showRom}
            />
          ) : mode === "quiz-mc" ? (
            <QuizMC
              item={cur}
              pool={list}
              onResult={() =>
                setIndex((i) => (i + 1) % Math.max(1, list.length))
              }
              showRom={settings.showRom}
            />
          ) : (
            <QuizFill
              item={cur}
              onResult={() =>
                setIndex((i) => (i + 1) % Math.max(1, list.length))
              }
              showRom={settings.showRom}
            />
          ))
        )}

        {}
      </main>

      {/* ABOUT */}
      <Modal
        open={showAbout}
        onClose={() => setShowAbout(false)}
        title="About & Licenses"
      >
        <p>
          Kosakata Intermediate/Advanced bisa diambil dari daftar frekuensi
          Wiktionary (CC BY-SA). Atribusi wajib.
        </p>
        <ul className="list-disc ml-6">
          <li>Wiktionary Frequency lists/Korean & Korean 5800 (CC BY-SA)</li>
          <li>Romanisasi: hangul-romanization (MIT) / kroman (MIT)</li>
        </ul>
      </Modal>

      {/* SETTINGS */}
      <Modal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        title="Settings"
      >
        <div className="space-y-3">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.showRom}
              onChange={(e) => settings.setShowRom(e.target.checked)}
            />{" "}
            Tampilkan romanisasi
          </label>
          <div>
            <div className="text-sm text-[color:var(--muted)] mb-1">
              Kecepatan TTS: {settings.ttsRate.toFixed(2)}
            </div>
            <input
              className="w-full"
              type="range"
              min="0.7"
              max="1.1"
              step="0.05"
              value={settings.ttsRate}
              onChange={(e) => settings.setTtsRate(Number(e.target.value))}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
