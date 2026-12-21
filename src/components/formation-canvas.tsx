"use client";

import { Canvas } from "@react-three/fiber";
import { Component, useEffect, useState, type ErrorInfo, type ReactNode, type RefObject } from "react";
import { ParticleField } from "@/components/particle-field";

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("WebGL scene unavailable; showing static formation.", error, info);
  }

  render() {
    return this.state.failed ? (
      <div className="formation-fallback" />
    ) : (
      this.props.children
    );
  }
}

export default function FormationCanvas({
  morph,
}: {
  morph: RefObject<{ value: number }>;
}) {
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    const probe = document.createElement("canvas");
    let context: WebGL2RenderingContext | null = null;
    try {
      context = probe.getContext("webgl2", {
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      context = null;
    }

    if (context) {
      context.getExtension("WEBGL_lose_context")?.loseContext();
    }
    setWebglAvailable(Boolean(context));
  }, []);

  if (webglAvailable !== true) {
    return <div className="formation-fallback" />;
  }

  return (
    <WebGLErrorBoundary>
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        fallback={<div className="formation-fallback" />}
      >
        <ParticleField morph={morph} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
