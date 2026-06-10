import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PLANETS, type PlanetKey } from "../data/planets";
import ModelCanvas from "../three/ModelCanvas";
import Card from "../components/Card";
import NavButton from "../components/NavButton";
import PrimaryButton from "../components/PrimaryButton";

interface ResultScreenProps {
  name: string;
  planetKey: PlanetKey;
  onRestart: () => void;
}

/** One L-shaped corner bracket of the Figma "Planet Obj" frame. */
function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const sides: Record<string, string> = {
    tl: "border-t-2 border-l-2 top-0 left-0",
    tr: "border-t-2 border-r-2 top-0 right-0",
    bl: "border-b-2 border-l-2 bottom-0 left-0",
    br: "border-b-2 border-r-2 bottom-0 right-0",
  };
  return (
    <span
      className={`pointer-events-none absolute h-10 w-10 border-white/90 ${sides[pos]}`}
    />
  );
}

export default function ResultScreen({
  name,
  planetKey,
  onRestart,
}: ResultScreenProps) {
  const planet = PLANETS[planetKey];
  const [reveal, setReveal] = useState(0); // planet scale-in
  const [expanded, setExpanded] = useState(false); // frame state2 -> state1

  useEffect(() => {
    const e = window.setTimeout(() => setExpanded(true), 250);
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setReveal(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const id = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 700);
    return () => {
      window.clearTimeout(e);
      window.clearTimeout(id);
      cancelAnimationFrame(raf);
    };
  }, [planetKey]);

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center px-5 py-8">
      <Card className="flex flex-col items-center text-center">
        <motion.p
          className="text-[18px] text-white sm:text-[20px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          الكوكب الأقرب لك يا <span className="text-figma-accent">{name}</span> هو
        </motion.p>

        <motion.p
          className="mt-1 text-[28px] font-medium text-white sm:text-[32px]"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, type: "spring", stiffness: 150, damping: 14 }}
        >
          {planet.nameAr}
        </motion.p>

        {/* Planet Obj frame: corner brackets expand (state2 -> state1),
            the 3D planet reveals inside. Saturn's ring may overflow freely. */}
        <motion.div
          className="relative my-7 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <motion.div
            className="relative"
            initial={{ width: 160, height: 160 }}
            animate={{
              width: expanded ? 272 : 160,
              height: expanded ? 272 : 160,
            }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
          >
            <Corner pos="tl" />
            <Corner pos="tr" />
            <Corner pos="bl" />
            <Corner pos="br" />
            <div className="absolute inset-0 overflow-visible">
              <ModelCanvas
                url={planet.model}
                target={2.55}
                autoRotate={0.4}
                reveal={reveal}
                ring={planetKey === "saturn"}
                ringColor={planet.color}
              />
            </div>
          </motion.div>
        </motion.div>

        <motion.p
          className="max-w-[460px] text-[15px] leading-relaxed text-white sm:text-[16px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {planet.description}
        </motion.p>

        <motion.p
          className="mt-5 text-[14px] leading-relaxed text-white/90 sm:text-[16px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          شارك نتيجتك على منصة X بهاشتاق #KAUWorldSpaceWeek2026
        </motion.p>

        <motion.div
          className="mt-7 w-full max-w-[334px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <PrimaryButton onClick={onRestart}>إعادة الاختبار</PrimaryButton>
        </motion.div>
      </Card>
    </div>
  );
}
