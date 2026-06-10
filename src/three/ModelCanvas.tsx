import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import PlanetModel from "./PlanetModel";

interface ModelCanvasProps {
  url: string;
  target?: number;
  autoRotate?: number;
  reveal?: number;
  className?: string;
  baseRotation?: [number, number, number];
  spinAxis?: "x" | "y" | "z";
  /** draw a procedural ring (used for Saturn, whose model ring is too thin) */
  ring?: boolean;
  ringColor?: string;
}

/** Procedural Saturn ring — the .glb ring is too thin to read, so we add one. */
function SaturnRing({
  target,
  reveal,
  color,
}: {
  target: number;
  reveal: number;
  color: string;
}) {
  const geometry = useMemo(() => {
    const inner = target * 0.6;
    const outer = target * 0.95;
    return new THREE.RingGeometry(inner, outer, 96);
  }, [target]);

  const eased = reveal * reveal * (3 - 2 * reveal);

  return (
    <group scale={eased} rotation={[-1.35, 0, 0.28]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.15}
          side={THREE.DoubleSide}
          transparent
          opacity={0.85}
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}

/** Reusable Three.js canvas with soft space lighting (no network HDRs). */
export default function ModelCanvas({
  url,
  target = 2.2,
  autoRotate = 0.25,
  reveal = 1,
  className,
  baseRotation = [0, 0, 0],
  spinAxis = "y",
  ring = false,
  ringColor = "#e6c98a",
}: ModelCanvasProps) {
  return (
    <Canvas
      className={className}
      camera={{ position: [0, 0, 6], fov: 38 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#bcd0ff", "#1a1030", 0.5]} />
      <directionalLight position={[5, 3, 5]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-6, -2, -4]} intensity={0.4} color="#8b7bf7" />
      <pointLight position={[0, 0, 4]} intensity={0.6} color="#5ad1e6" />
      <Suspense fallback={null}>
        <PlanetModel
          url={url}
          target={target}
          autoRotate={autoRotate}
          reveal={reveal}
          baseRotation={baseRotation}
          spinAxis={spinAxis}
        />
        {ring && (
          <SaturnRing target={target} reveal={reveal} color={ringColor} />
        )}
      </Suspense>
    </Canvas>
  );
}
