import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useGLTF } from "@react-three/drei";

import Background from "./components/Background";
import Footer from "./components/Footer";
import TargetCursor from "./components/reactbits/TargetCursor";

import LoadingScreen from "./screens/LoadingScreen";
import StartScreen from "./screens/StartScreen";
import NameScreen from "./screens/NameScreen";
import QuizScreen from "./screens/QuizScreen";
import ResultScreen from "./screens/ResultScreen";

import { computeResult } from "./data/questions";
import { PLANETS, type PlanetKey } from "./data/planets";

type Stage = "loading" | "start" | "name" | "quiz" | "result";

// Preload all models so reveals are instant.
useGLTF.preload("/models/3d.glb");
Object.values(PLANETS).forEach((p) => useGLTF.preload(p.model));

export default function App() {
  const [stage, setStage] = useState<Stage>("loading");
  const [name, setName] = useState("");
  const [planetKey, setPlanetKey] = useState<PlanetKey>("earth");

  // first 1 second = loading screen with the 3d.glb
  useEffect(() => {
    const t = setTimeout(() => setStage("start"), 1000);
    return () => clearTimeout(t);
  }, []);

  const handleComplete = (answers: Record<number, string>) => {
    setPlanetKey(computeResult(answers));
    setStage("result");
  };

  const restart = () => {
    setName("");
    setStage("name");
  };

  return (
    <div className="relative flex min-h-[100dvh] flex-col">
      <Background />
      <TargetCursor />

      <main className="relative z-10 flex flex-1 flex-col">
        <AnimatePresence mode="wait">
          {stage === "loading" && <LoadingScreen key="loading" />}

          {stage === "start" && (
            <StartScreen key="start" onStart={() => setStage("name")} />
          )}

          {stage === "name" && (
            <NameScreen
              key="name"
              onSubmit={(n) => {
                setName(n);
                setStage("quiz");
              }}
            />
          )}

          {stage === "quiz" && (
            <QuizScreen
              key="quiz"
              onComplete={handleComplete}
              onBackToName={() => setStage("name")}
            />
          )}

          {stage === "result" && (
            <ResultScreen
              key="result"
              name={name}
              planetKey={planetKey}
              onRestart={restart}
            />
          )}
        </AnimatePresence>
      </main>

      {stage !== "loading" && <Footer />}
    </div>
  );
}
