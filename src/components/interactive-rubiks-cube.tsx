"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  Group,
  MeshStandardMaterial,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Axis = "x" | "y" | "z";
type Layer = -1 | 1;
type CubeMove = { axis: Axis; layer: Layer; direction: -1 | 1 };
type Cubelet = { id: number; x: number; y: number; z: number };
type Sticker = {
  position: [number, number, number];
  rotation: [number, number, number];
  material: StickerColor;
};
type StickerColor = "red" | "orange" | "white" | "yellow" | "green" | "blue";

const CUBE_BODY = "#10100e";
const STICKER_COLORS: Record<StickerColor, string> = {
  white: "#ffffff",
  yellow: "#ffd500",
  green: "#009b48",
  blue: "#0046ad",
  red: "#b71234",
  orange: "#ff5800",
};

const GRID_SPACING = 0.34;
const CUBELET_SIZE = 0.32;
const STICKER_CENTER = 0.1615;
const cubeletGeometry = new RoundedBoxGeometry(CUBELET_SIZE, CUBELET_SIZE, CUBELET_SIZE, 3, 0.045);
const stickerGeometry = new RoundedBoxGeometry(0.286, 0.286, 0.018, 3, 0.025);
const turns: Axis[] = ["x", "y", "z"];

function makeScramble(length = 10): CubeMove[] {
  const moves: CubeMove[] = [];

  while (moves.length < length) {
    const previousAxis = moves.length > 0 ? moves[moves.length - 1].axis : null;
    const availableAxes = turns.filter((axis) => axis !== previousAxis);
    const axis = availableAxes[Math.floor(Math.random() * availableAxes.length)];
    moves.push({
      axis,
      layer: Math.random() < 0.5 ? -1 : 1,
      direction: Math.random() < 0.5 ? -1 : 1,
    });
  }

  return moves;
}

function stickersFor(cubelet: Cubelet): Sticker[] {
  const stickers: Sticker[] = [];

  if (cubelet.x === 1) {
    stickers.push({ position: [STICKER_CENTER, 0, 0], rotation: [0, Math.PI / 2, 0], material: "red" });
  }
  if (cubelet.x === -1) {
    stickers.push({ position: [-STICKER_CENTER, 0, 0], rotation: [0, -Math.PI / 2, 0], material: "orange" });
  }
  if (cubelet.y === 1) {
    stickers.push({ position: [0, STICKER_CENTER, 0], rotation: [-Math.PI / 2, 0, 0], material: "white" });
  }
  if (cubelet.y === -1) {
    stickers.push({ position: [0, -STICKER_CENTER, 0], rotation: [Math.PI / 2, 0, 0], material: "yellow" });
  }
  if (cubelet.z === 1) {
    stickers.push({ position: [0, 0, STICKER_CENTER], rotation: [0, 0, 0], material: "green" });
  }
  if (cubelet.z === -1) {
    stickers.push({ position: [0, 0, -STICKER_CENTER], rotation: [0, Math.PI, 0], material: "blue" });
  }

  return stickers;
}

function CubeScene({
  scrambleKey,
  reducedMotion,
}: {
  scrambleKey: number;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<Group>(null);
  const cubieRefs = useRef(new Map<number, Group>());
  const cubies = useMemo<Cubelet[]>(() => {
    const result: Cubelet[] = [];
    let id = 0;

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) result.push({ id: id++, x, y, z });
      }
    }

    return result;
  }, []);
  const materials = useMemo(() => ({
    body: new MeshStandardMaterial({ color: CUBE_BODY, roughness: 0.76, metalness: 0 }),
    ...Object.fromEntries(
      Object.entries(STICKER_COLORS).map(([name, color]) => [
        name,
        new MeshStandardMaterial({ color, roughness: 0.76, metalness: 0 }),
      ]),
    ) as Record<StickerColor, MeshStandardMaterial>,
  }), []);

  useEffect(() => () => {
    Object.values(materials).forEach((material) => material.dispose());
  }, [materials]);

  useEffect(() => {
    if (scrambleKey === 0) return;

    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let activeTween: gsap.core.Tween | undefined;
    let activePivot: Group | undefined;
    let activeCubies: Group[] = [];
    const scramble = makeScramble();

    const doMove = (index: number) => {
      if (cancelled || index >= scramble.length) return;

      const move = scramble[index];
      const pivot = new Group();
      const selected = [...cubieRefs.current.values()].filter(
        (cubie) => Math.round(cubie.position[move.axis] / GRID_SPACING) === move.layer,
      );

      root.add(pivot);
      selected.forEach((cubie) => pivot.attach(cubie));
      activePivot = pivot;
      activeCubies = selected;

      activeTween = gsap.to(pivot.rotation, {
        [move.axis]: move.direction * Math.PI / 2,
        duration: reducedMotion ? 0 : 0.40,
        ease: "sine.out",
        onComplete: () => {
          if (cancelled) return;

          selected.forEach((cubie) => {
            root.attach(cubie);
            cubie.position.set(
              Math.round(cubie.position.x / GRID_SPACING) * GRID_SPACING,
              Math.round(cubie.position.y / GRID_SPACING) * GRID_SPACING,
              Math.round(cubie.position.z / GRID_SPACING) * GRID_SPACING,
            );
            cubie.quaternion.normalize();
          });
          root.remove(pivot);
          activePivot = undefined;
          activeCubies = [];
          doMove(index + 1);
        },
      });
    };

    doMove(0);

    return () => {
      cancelled = true;
      activeTween?.kill();

      if (activePivot) {
        activePivot.rotation.set(0, 0, 0);
        activeCubies.forEach((cubie) => {
          root.attach(cubie);
          cubie.position.set(
            Math.round(cubie.position.x / GRID_SPACING) * GRID_SPACING,
            Math.round(cubie.position.y / GRID_SPACING) * GRID_SPACING,
            Math.round(cubie.position.z / GRID_SPACING) * GRID_SPACING,
          );
          cubie.quaternion.normalize();
        });
        root.remove(activePivot);
      }
    };
  }, [reducedMotion, scrambleKey]);

  return (
    <group ref={rootRef} rotation={[-0.48, -0.66, 0]}>
      {cubies.map((cubelet) => (
        <group
          key={cubelet.id}
          position={[cubelet.x * GRID_SPACING, cubelet.y * GRID_SPACING, cubelet.z * GRID_SPACING]}
          ref={(node) => {
            if (node) cubieRefs.current.set(cubelet.id, node);
            else cubieRefs.current.delete(cubelet.id);
          }}
        >
          <mesh geometry={cubeletGeometry} material={materials.body} />
          {stickersFor(cubelet).map((sticker, index) => (
            <mesh
              key={index}
              geometry={stickerGeometry}
              material={materials[sticker.material]}
              position={sticker.position}
              rotation={sticker.rotation}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function CubeFallback() {
  return (
    <div className="rubiks-cube-fallback" aria-hidden="true">
      {["front", "right", "top"].map((face) => (
        <div className={`rubiks-cube-face rubiks-cube-face--${face}`} key={face}>
          {Array.from({ length: 9 }, (_, index) => <span className="rubiks-cube-cell" key={index} />)}
        </div>
      ))}
    </div>
  );
}

export function InteractiveRubiksCube({
  scrambleKey,
}: {
  scrambleKey: number;
}) {
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglAvailable(supportsWebGL());
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (webglAvailable === null) return null;

  return webglAvailable ? (
    <div className="rubiks-cube-canvas-shell" aria-hidden="true">
      <Canvas
        camera={{ position: [5.6, 5.2, 6.6], fov: 40, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        frameloop="always"
      >
        <ambientLight intensity={1.65} />
        <directionalLight position={[4, 6, 7]} intensity={1.7} />
        <directionalLight position={[-4, -5, -3]} intensity={0.55} />
        <CubeScene
          scrambleKey={scrambleKey}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  ) : (
    <div className="rubiks-cube-canvas-shell" aria-hidden="true">
      <CubeFallback />
    </div>
  );
}
