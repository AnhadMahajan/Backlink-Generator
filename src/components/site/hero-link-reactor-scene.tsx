"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, MeshDistortMaterial, Stars } from "@react-three/drei";
import type { Group } from "three";

const nodePositions: [number, number, number][] = [
  [0, 0, 0],
  [1.7, 1.1, -0.5],
  [-1.8, 0.8, 0.4],
  [1.1, -1.4, 0.6],
  [-1.2, -1.1, -0.7],
  [0.2, 2.1, 0.5],
];

function ReactorCore() {
  const groupRef = useRef<Group>(null);
  const connections = useMemo(
    () => [
      [nodePositions[0], nodePositions[1]],
      [nodePositions[0], nodePositions[2]],
      [nodePositions[0], nodePositions[3]],
      [nodePositions[1], nodePositions[5]],
      [nodePositions[2], nodePositions[4]],
      [nodePositions[3], nodePositions[4]],
    ],
    [],
  );

  useFrame((state) => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.16;
    groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.35) * 0.15;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[0.9, 20]} />
        <MeshDistortMaterial
          color="#5de2bf"
          speed={1.8}
          distort={0.22}
          roughness={0.18}
          metalness={0.75}
        />
      </mesh>
      {nodePositions.map((position, index) => (
        <Float key={position.join("-")} speed={2 + index * 0.2} rotationIntensity={0.55}>
          <mesh position={position}>
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? "#c4ff6e" : "#ef9f67"}
              emissive={index % 2 === 0 ? "#5de2bf" : "#d17644"}
              emissiveIntensity={0.55}
            />
          </mesh>
        </Float>
      ))}
      {connections.map(([start, end], index) => (
        <Line
          key={index}
          points={[start, end]}
          color={index % 2 === 0 ? "#5de2bf" : "#ef9f67"}
          lineWidth={1.3}
          transparent
          opacity={0.7}
        />
      ))}
    </group>
  );
}

export default function HeroLinkReactorScene() {
  return (
    <div className="surface-panel relative h-[420px] overflow-hidden rounded-[2rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(196,255,110,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(239,159,103,0.18),transparent_24%)]" />
      <Canvas camera={{ position: [0, 0, 5.4], fov: 42 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 4, 3]} intensity={1.4} />
        <Stars radius={14} depth={20} count={800} factor={2.4} saturation={0} fade />
        <Float floatIntensity={0.7} rotationIntensity={0.4}>
          <ReactorCore />
        </Float>
      </Canvas>
      <div className="pointer-events-none absolute inset-x-6 bottom-6 rounded-[1.5rem] border border-white/10 bg-black/24 p-4 backdrop-blur-md">
        <div className="eyebrow">Link graph reactor</div>
        <div className="mt-2 flex items-end justify-between gap-4">
          <div>
            <div className="font-display text-2xl text-white">1,284 high-fit domains</div>
            <p className="mt-1 text-sm text-white/56">
              63% of this month&apos;s wins came from competitor-gap clusters and broken-link recoveries.
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase tracking-[0.24em] text-white/36">Reply rate</div>
            <div className="font-display text-3xl text-acid-300">24.1%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
