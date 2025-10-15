import React from "react";
import {
  motion,
  AnimatePresence,
  useAnimation,
  useMotionValue,
  useTransform,
} from "framer-motion";
import * as HangulRomanization from "hangul-romanization";
import Card from "./ui/Card";
import Button from "./ui/Button";
import { FlipHorizontal2, Volume2 } from "lucide-react";

//TODO: Define type
export default function FlashCard({
  item,
  flipped,
  onFlip,
  onSpeak,
  showRom,
  onSwipeNext,
}: any) {
  const controls = useAnimation();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-15, 0, 15]);
  const fade = useTransform(x, [-300, 0, 300], [0.6, 1, 0.6]);
  const rom =
    item.romanization ||
    (HangulRomanization?.convert
      ? HangulRomanization.convert(item.hangul)
      : "");
  const meaningLine = [item.meaning_id, item.meaning_en]
    .filter(Boolean)
    .join(" / ");
  const exKo = item.example_ko?.trim()?.length
    ? item.example_ko
    : `예: ${item.hangul}`;
  const exId = item.example_id?.trim()?.length
    ? item.example_id
    : "Contoh: (otomatis)";
  const exEn = item.example_en?.trim()?.length
    ? item.example_en
    : "Example: (auto)";
  function handleDragEnd(
    _: any,
    info: { offset: { x: number }; velocity: { x: number } }
  ) {
    const swipeThreshold = 120; // px
    const velocityThreshold = 600; // px/s
    const offsetX = info?.offset?.x ?? 0;
    const velocityX = info?.velocity?.x ?? 0;
    const isSwipe =
      Math.abs(offsetX) > swipeThreshold ||
      Math.abs(velocityX) > velocityThreshold;
    if (isSwipe && typeof onSwipeNext === "function") {
      const direction =
        offsetX !== 0 ? Math.sign(offsetX) : Math.sign(velocityX) || 1;
      const flyOutX =
        direction *
        (typeof window !== "undefined" ? window.innerWidth + 200 : 1000);
      controls
        .start({
          x: flyOutX,
          rotate: direction * 25,
          opacity: 0,
          transition: { duration: 0.28 },
        })
        .then(() => {
          onSwipeNext();
          controls.set({ x: 0, rotate: 0, opacity: 1 });
          x.set(0);
        });
      return;
    }
    controls.start({
      x: 0,
      rotate: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 500, damping: 35 },
    });
  }

  return (
    <motion.div
      layout
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.3}
      onDragEnd={handleDragEnd}
      animate={controls}
      style={{ x, rotate, opacity: fade, touchAction: "pan-y" }}
      whileDrag={{ scale: 1.02 }}
      className="w-full h-64 sm:h-72 md:h-80 lg:h-96"
    >
      <Card className="w-full h-full p-5 flex items-center justify-center bg-gradient-to-br from-white to-indigo-50">
        <div className="w-full h-full relative">
          <div className="absolute top-3 right-3 flex gap-2">
            <Button
              aria-label="Pronounce"
              onClick={onSpeak}
              className="!px-3 !py-2"
            >
              <Volume2 size={18} />
            </Button>
            <Button aria-label="Flip" onClick={onFlip} className="!px-3 !py-2">
              <FlipHorizontal2 size={18} />
            </Button>
          </div>
          <AnimatePresence mode="wait">
            {!flipped ? (
              <motion.div
                key="front"
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full grid place-content-center text-center"
              >
                <div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-semibold prose">
                    {item.hangul || "예: 한국어"}
                  </div>
                  {showRom && (
                    <div className="mt-2 text-base sm:text-lg prose">
                      {item.hangul ? rom : "han-gug-eo"}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="back"
                initial={{ rotateY: -90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: 90, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full grid place-content-center text-center"
              >
                <div className="space-y-2">
                  <div className="text-xl sm:text-2xl font-medium prose">
                    {meaningLine || "Bahasa Korea / Korean language"}
                  </div>
                  <div className="prose">
                    <div className="text-base">
                      {exKo || "예: 한국어 좋아요."}
                    </div>
                    <div className="text-sm prose">
                      {exId || "Contoh: (otomatis)"}
                      {item.example_en ? ` / ${exEn}` : ""}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  );
}
