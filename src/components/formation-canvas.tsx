"use client";

import { Canvas } from "@react-three/fiber";
import type { RefObject } from "react";
import { ParticleField } from "@/components/particle-field";

export default function FormationCanvas({
  morph,
}: {
  morph: RefObject<{ value: number }>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      fallback={<div className="formation-fallback" />}
    >
      <ParticleField morph={morph} />
    </Canvas>
  );
}
