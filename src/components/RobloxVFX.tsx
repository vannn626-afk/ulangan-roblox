import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const ExclamationPop: React.FC<{
  position: [number, number, number];
  active: boolean;
}> = ({ position, active }) => {
  const frame = useCurrentFrame();
  if (!active) return null;
  const bob = Math.sin(frame * 0.45) * 0.18;

  return (
    <group position={[position[0], position[1] + bob, position[2]]}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.26, 0.72, 0.26]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, -0.15, 0]} castShadow>
        <boxGeometry args={[0.26, 0.26, 0.26]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
};

export const SweatDrops: React.FC<{
  position: [number, number, number];
  active: boolean;
}> = ({ position, active }) => {
  const frame = useCurrentFrame();
  if (!active) return null;

  return (
    <group position={position}>
      {[0, 1, 2].map((i) => {
        const cycle = (frame + i * 11) % 30;
        const dropY = interpolate(cycle, [0, 30], [0.6, -0.9]);
        const spreadX = (i - 1) * 0.48;
        const scale = interpolate(cycle, [0, 8, 28, 30], [0.2, 1, 0.7, 0.05]);
        return (
          <mesh key={i} position={[spreadX, dropY, 0.4]} scale={[scale, scale * 1.4, scale]}>
            <boxGeometry args={[0.18, 0.18, 0.18]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.5} />
          </mesh>
        );
      })}
    </group>
  );
};

export const CoughSoundwave: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => {
  const frame = useCurrentFrame();
  const elapsed = frame - triggerFrame;
  if (elapsed < 0 || elapsed > 50) return null;

  const zPos = interpolate(elapsed, [0, 32, 50], [3.6, -7.2, -3.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(elapsed, [0, 20, 50], [0.35, 1.5, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <group position={[0, 4.1, zPos]} scale={[scale, scale, scale]}>
      <mesh>
        <torusGeometry args={[0.8, 0.14, 8, 16]} />
        <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0, 0, 0.4]} scale={[0.6, 0.6, 0.6]}>
        <torusGeometry args={[0.7, 0.12, 8, 16]} />
        <meshStandardMaterial color="#fb923c" emissive="#ea580c" emissiveIntensity={1.0} />
      </mesh>
    </group>
  );
};

export const SleepZzz: React.FC<{
  position: [number, number, number];
  active: boolean;
}> = ({ position, active }) => {
  const frame = useCurrentFrame();
  if (!active) return null;

  return (
    <group position={position}>
      {[0, 1, 2].map((i) => {
        const cycle = (frame + i * 24) % 72;
        const y = interpolate(cycle, [0, 72], [0, 2.2]);
        const x = Math.sin(cycle * 0.12) * 0.3;
        const s = interpolate(cycle, [0, 15, 60, 72], [0.1, 0.9, 0.7, 0.05]);
        return (
          <mesh key={i} position={[x, y, 0]} scale={[s, s, s]}>
            <boxGeometry args={[0.38, 0.38, 0.16]} />
            <meshStandardMaterial color="#93c5fd" emissive="#3b82f6" emissiveIntensity={0.6} />
          </mesh>
        );
      })}
    </group>
  );
};
