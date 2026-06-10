import Card from "../components/Card";
import PrimaryButton from "../components/PrimaryButton";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div
      key="start"
      className="flex w-full flex-1 flex-col items-center justify-center px-5 py-8"
    >
      <Card className="flex flex-col items-center text-center">
        <h1 className="text-[26px] font-bold leading-snug text-white sm:text-[34px]">
          تعرّف على الكوكب الأقرب لشخصيتك !
        </h1>
        <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed text-white/85 sm:text-[18px]">
          من خلال 10 أسئلة فقط راح نتعرف على الكوكب الذي بداخلك، هل أنت مستعد؟
        </p>
        <div className="mt-8 w-full max-w-[334px]">
          <PrimaryButton onClick={onStart}>يلا نبدأ</PrimaryButton>
        </div>
      </Card>
    </div>
  );
}
