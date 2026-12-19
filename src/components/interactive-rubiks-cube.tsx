"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  BoxGeometry,
  Group,
  MeshBasicMaterial,
  PlaneGeometry,
} from "three";

type Axis = "x" | "y" | "z";
type Layer = -1 | 1;
type CubeMove = { axis: Axis; layer: Layer; direction: -1 | 1 };
type Cubelet = { id: number; x: number; y: number; z: number };

const GRID_SPACING = 1.04;
const cubeletGeometry = new BoxGeometry(0.96, 0.96, 0.96);
const stickerGeometry = new PlaneGeometry(0.84, 0.84);
const turns: Axis[] = ["x", "y", "z"];

function makeScramble(length = 5): CubeMove[] {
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

function CubeScene({
  scrambleKey,
  inkColor,
  canvasColor,
  reducedMotion,
}: {
  scrambleKey: number;
  inkColor: string;
  canvasColor: string;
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

  const materials = useMemo(
    () => ({
      body: new MeshBasicMaterial({ color: inkColor }),
      ink: new MeshBasicMaterial({ color: inkColor }),
      canvas: new MeshBasicMaterial({ color: canvasColor }),
    }),
    [canvasColor, inkColor],
  );

  useEffect(() => () => {
    materials.body.dispose();
    materials.ink.dispose();
    materials.canvas.dispose();
  }, [materials]);

  useEffect(() => {
    if (scrambleKey === 0) return;

    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let activeTween: gsap.core.Tween | undefined;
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

      activeTween = gsap.to(pivot.rotation, {
        [move.axis]: move.direction * Math.PI / 2,
        duration: reducedMotion ? 0 : 0.15,
        ease: "power2.inOut",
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
          doMove(index + 1);
        },
      });
    };

    doMove(0);

    return () => {
      cancelled = true;
      activeTween?.kill();
    };
  }, [reducedMotion, scrambleKey]);

  return (
    <group ref={rootRef} rotation={[-0.48, -0.66, 0]}>
      {cubies.map((cubie) => (
        <group
          key={cubie.id}
          position={[cubie.x * GRID_SPACING, cubie.y * GRID_SPACING, cubie.z * GRID_SPACING]}
          ref={(node) => {
            if (node) cubieRefs.current.set(cubie.id, node);
            else cubieRefs.current.delete(cubie.id);
          }}
        >
          <mesh geometry={cubeletGeometry} material={materials.body} />
          {cubie.x === 1 && <Sticker position={[0.481, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.ink} />}
          {cubie.x === -1 && <Sticker position={[-0.481, 0, 0]} rotation={[0, -Math.PI / 2, 0]} material={materials.canvas} />}
          {cubie.y === 1 && <Sticker position={[0, 0.481, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.ink} />}
          {cubie.y === -1 && <Sticker position={[0, -0.481, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.canvas} />}
          {cubie.z === 1 && <Sticker position={[0, 0, 0.481]} rotation={[0, 0, 0]} material={materials.ink} />}
          {cubie.z === -1 && <Sticker position={[0, 0, -0.481]} rotation={[0, Math.PI, 0]} material={materials.canvas} />}
        </group>
      ))}
    </group>
  );
}

function Sticker({
  position,
  rotation,
  material,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  material: MeshBasicMaterial;
}) {
  return <mesh position={position} rotation={rotation} geometry={stickerGeometry} material={material} />;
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
  inkColor,
  canvasColor,
}: {
  scrambleKey: number;
  inkColor: string;
  canvasColor: string;
}) {
  const [webglAvailable, setWebglAvailable] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglAvailable(supportsWebGL());
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="rubiks-cube-canvas-shell" aria-hidden="true">
      {webglAvailable ? (
        <Canvas
          camera={{ position: [4.4, 4, 5.4], fov: 33 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
          frameloop="always"
        >
          <CubeScene
            scrambleKey={scrambleKey}
            inkColor={inkColor}
            canvasColor={canvasColor}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      ) : (
        <CubeFallback />
      )}
    </div>
  );
}
