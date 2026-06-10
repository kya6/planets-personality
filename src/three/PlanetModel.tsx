import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface PlanetModelProps {
  url: string;
  /** target on-screen size of the planet SPHERE (the highest-poly mesh) */
  target?: number;
  autoRotate?: number; // radians / sec
  /** 0..1 reveal progress for scale-in animation on the result screen */
  reveal?: number;
  /** base orientation [x,y,z] in radians, applied before the auto-spin */
  baseRotation?: [number, number, number];
  /** which axis the auto-spin turns around */
  spinAxis?: "x" | "y" | "z";
}

export default function PlanetModel({
  url,
  target = 2.2,
  autoRotate = 0.25,
  reveal = 1,
  baseRotation = [0, 0, 0],
  spinAxis = "y",
}: PlanetModelProps) {
  const { scene } = useGLTF(url);
  const group = useRef<THREE.Group>(null);
  const cloned = useMemo(() => scene.clone(true), [scene]);

  const { scale, center } = useMemo(() => {
    let bodyMesh: THREE.Mesh | null = null;
    let maxVerts = -1;
    cloned.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && m.geometry) {
        const count = m.geometry.getAttribute("position")?.count ?? 0;
        if (count > maxVerts) {
          maxVerts = count;
          bodyMesh = m;
        }
      }
      const mat = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
      if (mat) {
        const mats = Array.isArray(mat) ? mat : [mat];
        mats.forEach((mm) => {
          const std = mm as THREE.MeshStandardMaterial;
          if (std.map) std.map.colorSpace = THREE.SRGBColorSpace;
          std.needsUpdate = true;
        });
      }
    });

    const box = new THREE.Box3();
    if (bodyMesh) {
      (bodyMesh as THREE.Mesh).geometry.computeBoundingBox();
      box.copy((bodyMesh as THREE.Mesh).geometry.boundingBox!);
      box.applyMatrix4((bodyMesh as THREE.Mesh).matrixWorld);
    } else {
      box.setFromObject(cloned);
    }
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    return { scale: target / maxDim, center };
  }, [cloned, target]);

  useFrame((_, delta) => {
    if (group.current && autoRotate) {
      group.current.rotation[spinAxis] += delta * autoRotate;
    }
  });

  const eased = reveal * reveal * (3 - 2 * reveal); // smoothstep

  return (
    <group ref={group} scale={eased} rotation={baseRotation}>
      <group scale={scale}>
        <primitive
          object={cloned}
          position={[-center.x, -center.y, -center.z]}
        />
      </group>
    </group>
  );
}
