import React, { useState } from "react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Input from "./ui/Input";

//TODO: Define type
export default function QuizFill({ item, onResult, showRom }: any) {
  const [val, setVal] = useState("");
  const corrects = [
    item.meaning_id?.toLowerCase(),
    item.meaning_en?.toLowerCase(),
  ].filter(Boolean);
  const check = () => onResult(corrects.includes(val.trim().toLowerCase()));
  return (
    <Card className="p-4">
      <div className="font-medium text-gray-900 mb-2">
        Isikan arti (ID/EN) untuk:
      </div>
      <div className="text-2xl font-semibold mb-4">
        {item.hangul || "한국어"}{" "}
        {showRom && (
          <span className="text-gray-500 text-base">
            ({item.hangul ? item.romanization : "han-gug-eo"})
          </span>
        )}
      </div>
      <div className="flex gap-2">
        <Input
          value={val}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setVal(e.target.value)
          }
          placeholder="Tulis arti dalam Bahasa Indonesia atau Inggris"
          className="flex-1"
        />
        <Button
          onClick={check}
          className="!bg-indigo-600 text-white border-indigo-600 hover:!bg-indigo-700"
        >
          Cek
        </Button>
      </div>
    </Card>
  );
}
