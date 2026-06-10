import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QUESTIONS } from "../data/questions";
import Card from "../components/Card";
import ChoiceCard from "../components/ChoiceCard";
import NavButton from "../components/NavButton";

interface QuizScreenProps {
  onComplete: (answers: Record<number, string>) => void;
  onBackToName: () => void;
}

export default function QuizScreen({ onComplete, onBackToName }: QuizScreenProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [direction, setDirection] = useState(1);

  const question = QUESTIONS[index];
  const selected = answers[question.id];
  const isLast = index === QUESTIONS.length - 1;

  const select = (choiceId: string) =>
    setAnswers((a) => ({ ...a, [question.id]: choiceId }));

  const next = () => {
    if (!selected) return;
    if (isLast) return onComplete(answers);
    setDirection(1);
    setIndex((i) => i + 1);
  };

  const back = () => {
    if (index === 0) return onBackToName();
    setDirection(-1);
    setIndex((i) => i - 1);
  };

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center px-5 py-8">
      <Card className="flex flex-col items-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={question.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -36 }}
            transition={{ duration: 0.3 }}
            className="flex w-full flex-col items-center"
          >
            <p className="text-[14px] text-white/70 sm:text-[16px]">
              السؤال {index + 1} / {QUESTIONS.length}
            </p>
            <h2 className="mb-7 mt-1 text-center text-[22px] font-bold leading-snug text-white sm:text-[30px]">
              {question.text}
            </h2>

            <div className="flex w-full max-w-[334px] flex-col gap-3">
              {question.choices.map((c, i) => (
                <ChoiceCard
                  key={c.id}
                  id={c.id}
                  text={c.text}
                  index={i}
                  selected={selected === c.id}
                  onSelect={() => select(c.id)}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* navigation: السابق on the right, التالي on the left */}
        <div className="mt-8 flex w-full max-w-[334px] items-center justify-between">
          <NavButton onClick={back}>السابق</NavButton>
          <NavButton onClick={next} disabled={!selected}>
            {isLast ? "اكتشف" : "التالي"}
          </NavButton>
        </div>
      </Card>
    </div>
  );
}
