import { useState } from "react";
import Card from "../components/Card";
import PrimaryButton from "../components/PrimaryButton";

interface NameScreenProps {
  onSubmit: (name: string) => void;
}

export default function NameScreen({ onSubmit }: NameScreenProps) {
  const [name, setName] = useState("");
  const [focused, setFocused] = useState(false);
  const typing = focused || name.length > 0; // Figma Input: state2 = typing

  const submit = () => {
    const trimmed = name.trim();
    if (trimmed) onSubmit(trimmed);
  };

  return (
    <div
      key="name"
      className="flex w-full flex-1 flex-col items-center justify-center px-5 py-8"
    >
      <Card className="flex flex-col items-center text-center">
        <h2 className="text-[24px] font-bold leading-snug text-white sm:text-[32px]">
          أولًا، عرّفنا بنفسك
        </h2>
        <p className="mt-3 text-[15px] text-white/85 sm:text-[18px]">
          ما هو اسمك الأول؟
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="mt-8 flex w-full max-w-[334px] flex-col items-center gap-7"
        >
          {/* Figma "Input": underline only (#8a38f5). Gray text idle, white typing. */}
          <input
            dir="rtl"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            maxLength={20}
            placeholder="مثال: محمد"
            className={`cursor-target h-[46px] w-full border-b-2 border-figma-underline bg-transparent text-center text-[20px] outline-none transition-colors placeholder:text-figma-gray sm:text-[24px] ${
              typing ? "text-white" : "text-figma-gray"
            }`}
          />

          <div className="w-full">
            <PrimaryButton type="submit" disabled={!name.trim()}>
              التالي
            </PrimaryButton>
          </div>
        </form>
      </Card>
    </div>
  );
}
