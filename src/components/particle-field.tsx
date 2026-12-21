"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  attribute vec3 aFlow;
  attribute vec3 aNetwork;
  attribute vec3 aOrbit;
  attribute float aSeed;
  attribute float aSize;
  varying float vAlpha;
  varying float vDepth;

  void main() {
    float experience = smoothstep(0.0, 1.0, uProgress);
    float expertise = smoothstep(1.0, 2.0, uProgress);
    float contact = smoothstep(2.0, 3.0, uProgress);
    vec3 organic = position;
    organic += vec3(
      sin(uTime * 0.31 + aSeed * 9.0),
      cos(uTime * 0.24 + aSeed * 7.0),
      sin(uTime * 0.18 + aSeed * 11.0)
    ) * 0.055;

    vec3 flow = aFlow;
    flow.y += sin(uTime * 0.42 + aSeed * 8.0) * 0.035;
    vec3 network = aNetwork;
    network += vec3(
      sin(uTime * 0.2 + aSeed * 5.0),
      cos(uTime * 0.16 + aSeed * 7.0),
      sin(uTime * 0.18 + aSeed * 9.0)
    ) * 0.018;
    vec3 orbit = aOrbit;
    orbit.xz = mat2(cos(uTime * 0.05), -sin(uTime * 0.05), sin(uTime * 0.05), cos(uTime * 0.05)) * orbit.xz;
    vec3 p = mix(organic, flow, experience);
    p = mix(p, network, expertise);
    p = mix(p, orbit, contact);

    float angle = sin(uTime * 0.11) * 0.11;
    mat2 turn = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
    p.xz = turn * p.xz;

    vec2 pointerDelta = p.xy - uPointer * 2.2;
    float cursorInfluence = exp(-dot(pointerDelta, pointerDelta) * 0.9);
    p.xy += normalize(pointerDelta + 0.0001) * cursorInfluence * 0.16;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * (8.0 / max(1.0, -mvPosition.z));
    vAlpha = 0.38 + 0.54 * sin(aSeed * 31.0 + uTime * 0.24);
    vDepth = clamp((-mvPosition.z - 3.0) / 8.0, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vDepth;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    float core = 1.0 - smoothstep(0.16, 0.5, d);
    if (core < 0.015) discard;
    vec3 tone = mix(vec3(0.36, 0.38, 0.41), vec3(0.96, 0.97, 0.98), vAlpha);
    gl_FragColor = vec4(tone, core * (0.36 + 0.46 * vAlpha) * (1.0 - vDepth * 0.24));
  }
`;

type ParticleFieldProps = {
  morph: RefObject<{ value: number }>;
};

function seeded(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function ParticleField({ morph }: ParticleFieldProps) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef(new THREE.Vector2());
  const reducedMotion = useRef(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      reducedMotion.current = motionPreference.matches;
    };
    const updatePointer = (event: PointerEvent) => {
      pointer.current.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        1 - (event.clientY / window.innerHeight) * 2,
      );
    };

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => {
      motionPreference.removeEventListener("change", updateMotionPreference);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  const geometry = useMemo(() => {
    const count = 11500;
    const positions = new Float32Array(count * 3);
    const flowTargets = new Float32Array(count * 3);
    const networkTargets = new Float32Array(count * 3);
    const orbitTargets = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const sizes = new Float32Array(count);

    const vertices = [
      [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1],
    ];
    const edges = [
      [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];
    const orbitRadii = [1.1, 1.42, 1.72, 1.98];

    for (let i = 0; i < count; i++) {
      const seed = seeded(i + 1);
      const theta = seeded(i + 21) * Math.PI * 2;
      const phi = Math.acos(2 * seeded(i + 71) - 1);
      const radius = 0.35 + Math.pow(seeded(i + 101), 0.72) * 1.55;
      const index = i * 3;
      positions[index] = Math.sin(phi) * Math.cos(theta) * radius * 1.22;
      positions[index + 1] = Math.cos(phi) * radius * 0.9;
      positions[index + 2] = Math.sin(phi) * Math.sin(theta) * radius * 0.82;

      const u = seeded(i + 137) * Math.PI * 2;
      const strand = Math.floor(seeded(i + 191) * 5);
      const phase = strand * (Math.PI * 2 / 5);
      const band = 0.36 + strand * 0.085;
      const ribbonRadius = 1.25 + band * Math.cos(u * 2 + phase);
      flowTargets[index] = Math.cos(u + phase * 0.2) * ribbonRadius * 1.5;
      flowTargets[index + 1] = Math.sin(u * 2 + phase) * 0.48 + (strand - 2) * 0.16;
      flowTargets[index + 2] = Math.sin(u + phase * 0.2) * ribbonRadius * 0.85;

      const edge = edges[Math.floor(seeded(i + 311) * edges.length)];
      const start = vertices[edge[0]];
      const end = vertices[edge[1]];
      const along = seeded(i + 347);
      const jitter = (seeded(i + 383) - 0.5) * 0.045;
      networkTargets[index] = (start[0] + (end[0] - start[0]) * along) * 1.65 + jitter;
      networkTargets[index + 1] = (start[1] + (end[1] - start[1]) * along) * 1.65 - jitter;
      networkTargets[index + 2] = (start[2] + (end[2] - start[2]) * along) * 1.65 + jitter;

      const orbitLane = Math.floor(seeded(i + 401) * orbitRadii.length);
      const orbitPlane = Math.floor(seeded(i + 431) * 3);
      const orbitAngle = seeded(i + 461) * Math.PI * 2;
      const orbitRadius = orbitRadii[orbitLane];
      const depth = Math.sin(orbitAngle * 2 + phase) * 0.12;
      if (orbitPlane === 0) {
        orbitTargets[index] = Math.cos(orbitAngle) * orbitRadius;
        orbitTargets[index + 1] = Math.sin(orbitAngle) * orbitRadius;
        orbitTargets[index + 2] = depth;
      } else if (orbitPlane === 1) {
        orbitTargets[index] = Math.cos(orbitAngle) * orbitRadius;
        orbitTargets[index + 1] = depth;
        orbitTargets[index + 2] = Math.sin(orbitAngle) * orbitRadius;
      } else {
        orbitTargets[index] = Math.cos(orbitAngle) * orbitRadius * 0.74;
        orbitTargets[index + 1] = Math.sin(orbitAngle) * orbitRadius * 0.74;
        orbitTargets[index + 2] = Math.cos(orbitAngle + phase) * orbitRadius * 0.56;
      }
      seeds[i] = seed;
      sizes[i] = 0.65 + seeded(i + 257) * 1.35;
    }

    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    result.setAttribute("aFlow", new THREE.BufferAttribute(flowTargets, 3));
    result.setAttribute("aNetwork", new THREE.BufferAttribute(networkTargets, 3));
    result.setAttribute("aOrbit", new THREE.BufferAttribute(orbitTargets, 3));
    result.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    result.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    return result;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
      uPixelRatio: { value: 1 },
    }),
    [],
  );

  useFrame(({ clock, gl }) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = reducedMotion.current ? 0 : clock.elapsedTime;
    material.current.uniforms.uProgress.value = morph.current?.value ?? 0;
    material.current.uniforms.uPointer.value.lerp(pointer.current, 0.035);
    material.current.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 1.5);
    if (points.current) {
      points.current.rotation.y = reducedMotion.current ? 0 : Math.sin(clock.elapsedTime * 0.09) * 0.08;
    }
  });

  return (
    <points ref={points} geometry={geometry}>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}
