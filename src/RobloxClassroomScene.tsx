import React, { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { getActiveSegment } from "./timeline";
import { RobloxAvatar, RobloxExpression } from "./components/RobloxAvatar";
import { RobloxEnvironment } from "./components/RobloxEnvironment";
import {
  CoughSoundwave,
  ExclamationPop,
  SleepZzz,
  SweatDrops,
} from "./components/RobloxVFX";
import { ShortsOverlay } from "./components/ShortsOverlay";

const CameraRig: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = useThree((state) => state.camera);

  useLayoutEffect(() => {
    let camX = 12;
    let camY = 9;
    let camZ = 14;
    let lookX = 0;
    let lookY = 2.6;
    let lookZ = 1.5;

    if (frame < 171) {
      const t = interpolate(frame, [0, 171], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camX = interpolate(t, [0, 1], [11, 6]);
      camY = interpolate(t, [0, 1], [8.5, 6.2]);
      camZ = interpolate(t, [0, 1], [14, 11]);
      lookZ = 2.5;
      if (frame >= 87 && frame <= 135) {
        camX += (random(`hkx-${frame}`) - 0.5) * 0.8;
        camY += (random(`hky-${frame}`) - 0.5) * 0.8;
      }
    } else if (frame < 486) {
      const angle = interpolate(frame, [171, 486], [0.45, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camX = Math.sin(angle) * 16;
      camZ = Math.cos(angle) * 16;
      camY = 9.5;
      lookZ = 1.2;
    } else if (frame < 674) {
      camX = interpolate(frame, [486, 674], [-4.5, 4.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = 5.4;
      camZ = 9.2;
      lookX = interpolate(frame, [486, 674], [-4.8, 4.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      lookY = 3.1;
      lookZ = 3.8;
    } else if (frame < 1006) {
      camX = interpolate(frame, [674, 740, 1006], [10.5, 8.2, 4.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = interpolate(frame, [674, 1006], [5.8, 5.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camZ = interpolate(frame, [674, 1006], [1.5, 4.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      lookX = interpolate(frame, [674, 780, 1006], [7.2, 3.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      lookY = 3.2;
      lookZ = -5.5;
      if (frame >= 690 && frame <= 740) {
        camX += (random(`drx-${frame}`) - 0.5) * 1.1;
        camY += (random(`dry-${frame}`) - 0.5) * 1.1;
      }
    } else if (frame < 1196) {
      camX = interpolate(frame, [1006, 1060], [4.2, 9.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = 7.5;
      camZ = 12.5;
      lookX = 0;
      lookY = 2.8;
      lookZ = 1.5;
      if (frame >= 1006 && frame <= 1120) {
        const power = interpolate(frame, [1006, 1120], [1.2, 0.15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        camX += (random(`pnx-${frame}`) - 0.5) * power;
        camY += (random(`pny-${frame}`) - 0.5) * power;
      }
    } else if (frame < 1590) {
      camX = interpolate(frame, [1196, 1230, 1460, 1520], [9.5, -5.8, -5.8, -2.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = 5.4;
      camZ = 9.4;
      lookX = interpolate(frame, [1460, 1520], [-4.8, -1.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      lookY = 3.2;
      lookZ = 3.8;
    } else if (frame < 1899) {
      camX = interpolate(frame, [1590, 1630], [-2.5, 3.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = 5.6;
      camZ = 10.2;
      lookX = 0;
      lookY = 3.3;
      lookZ = 2.2;
    } else if (frame < 2069) {
      camX = interpolate(frame, [1899, 1940], [3.2, 3.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = 4.6;
      camZ = interpolate(frame, [1899, 1940], [10.2, 1.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      lookX = 0;
      lookY = 3.4;
      lookZ = -4.5;
    } else if (frame < 2463) {
      const isClock = frame >= 2281 && frame < 2365;
      camX = isClock ? 5.2 : interpolate(frame, [2069, 2110], [3.6, 6.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = isClock ? 6.2 : 5.2;
      camZ = isClock ? -1.5 : 9.2;
      lookX = isClock ? 5.8 : 4.8;
      lookY = isClock ? 6.2 : 3.0;
      lookZ = isClock ? -8.0 : 3.6;
    } else {
      camX = interpolate(frame, [2463, 2520], [6.2, 11.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = interpolate(frame, [2463, 2520], [5.2, 8.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camZ = interpolate(frame, [2463, 2520], [9.2, 14.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      lookX = 0;
      lookY = 2.5;
      lookZ = 2.8;
    }

    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
  }, [frame, camera]);

  return null;
};

export const RobloxClassroomScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const segment = getActiveSegment(frame);

  const isPanic = frame >= 1006 && frame < 1590;
  const redPulse = isPanic ? 0.5 + 0.5 * Math.sin(frame * 0.35) : 0;

  const doorOpenProgress = spring({
    frame: frame - 688,
    fps,
    config: { damping: 10, stiffness: 160 },
  });

  const teacherX = interpolate(frame, [710, 860], [7.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const teacherZ = interpolate(frame, [710, 860], [-6.8, -3.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const teacherFacingBoard = frame >= 1590 && frame < 1899 ? Math.PI : 0;
  const teacherSlowTurn = interpolate(frame, [1899, 1975], [Math.PI, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const teacherRotY = frame >= 1899 && frame < 2069 ? teacherSlowTurn : teacherFacingBoard;
  const teacherWalkBob = frame >= 710 && frame < 860 ? Math.abs(Math.sin(frame * 0.35)) * 0.22 : 0;

  const jumpPanic =
    frame >= 1006 && frame < 1100
      ? Math.abs(Math.sin((frame - 1006) * 0.28)) * 1.15
      : 0;

  const ragdoll = spring({
    frame: frame - 2468,
    fps,
    config: { damping: 11, stiffness: 90 },
  });

  const idleBob = Math.sin(frame * 0.08) * 0.07;

  const expA: RobloxExpression =
    frame >= 2463
      ? "oof"
      : frame >= 1006 && frame < 1590
      ? "panic"
      : frame >= 171 && frame < 674
      ? "sleepy"
      : "chill";

  const expB: RobloxExpression =
    frame >= 2463
      ? "oof"
      : frame >= 1460 && frame < 1590
      ? "focused"
      : frame >= 1713 && frame < 1899
      ? "shocked"
      : frame >= 1006 && frame < 1196
      ? "panic"
      : "chill";

  const expC: RobloxExpression =
    frame >= 2463
      ? "oof"
      : frame >= 2069
      ? "focused"
      : frame >= 1006 && frame < 1196
      ? "shocked"
      : "chill";

  const expTeacher: RobloxExpression =
    frame >= 1899 && frame < 2069 ? "focused" : "angry";

  const penShakeArm =
    frame >= 1220 && frame < 1460 ? -1.4 + Math.sin(frame * 1.35) * 0.85 : -0.4;
  const isCoughing =
    (frame >= 1720 && frame <= 1742) ||
    (frame >= 1760 && frame <= 1782) ||
    (frame >= 1815 && frame <= 1848);

  const showMedicine = frame >= 2003 && frame < 2069;

  return (
    <AbsoluteFill style={{ backgroundColor: isPanic ? "#2a0606" : "#0f172a" }}>
      <Audio src={staticFile("voiceover.mp3")} />

      <ThreeCanvas
        width={width}
        height={height}
        shadows
        gl={{ antialias: true }}
        camera={{ fov: 38, position: [12, 9, 14] }}
      >
        <CameraRig />

        <ambientLight
          intensity={isPanic ? 0.38 : 0.72}
          color={isPanic ? "#fca5a5" : "#fffbeb"}
        />
        <directionalLight
          position={[-12, 15, 8]}
          intensity={isPanic ? 0.8 + redPulse * 1.4 : 1.45}
          color={isPanic ? "#ef4444" : "#fde68a"}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[10, 10, -8]} intensity={0.45} color="#93c5fd" />

        <RobloxEnvironment
          isPanic={isPanic}
          doorOpenProgress={frame >= 688 ? doorOpenProgress : 0}
          clockFastSpin={frame >= 2145 && frame < 2365}
          showExamPapers={frame >= 1196}
        />

        {/* Pak Guru */}
        {frame >= 690 && (
          <RobloxAvatar
            position={[teacherX, 0, teacherZ]}
            rotationY={teacherRotY}
            shirtColor="#1e3a8a"
            pantsColor="#1f2937"
            skinColor="#f3c69f"
            hairColor="#374151"
            glasses
            expression={expTeacher}
            bounceY={teacherWalkBob}
            rightArmRotX={
              showMedicine
                ? -1.35
                : frame >= 1006 && frame < 1196
                ? -1.6
                : -0.65
            }
            holdingStack={frame < 1196}
            holdingMedicine={showMedicine}
          />
        )}

        {/* Si A (Kiri - Pulpen Kering) */}
        <RobloxAvatar
          position={[-4.8, 0.35, 4.35]}
          rotationY={Math.PI}
          shirtColor="#ffffff"
          pantsColor="#1d4ed8"
          hairColor="#111827"
          tieColor="#1e40af"
          expression={expA}
          seated
          bounceY={jumpPanic + (frame < 674 ? idleBob : 0)}
          headRotY={frame >= 1460 && frame < 1590 ? -0.65 : frame >= 1220 && frame < 1460 ? Math.sin(frame * 0.4) * 0.3 : 0}
          rightArmRotX={penShakeArm}
          holdingPen={frame >= 1196 && frame < 1590}
          ragdollProgress={frame >= 2468 ? ragdoll : 0}
        />

        {/* Si B (Tengah - Kode Batuk) */}
        <RobloxAvatar
          position={[0, 0.35, 4.35]}
          rotationY={Math.PI}
          shirtColor="#ffffff"
          pantsColor="#1d4ed8"
          hairColor="#451a03"
          tieColor="#1e40af"
          expression={expB}
          seated
          bounceY={jumpPanic + (frame < 674 ? -idleBob : 0)}
          headRotX={isCoughing ? 0.38 : frame >= 1460 && frame < 1590 ? 0.42 : 0}
          rightArmRotX={isCoughing ? -1.45 : -0.35}
          ragdollProgress={frame >= 2468 ? ragdoll : 0}
        />

        {/* Si C (Kanan - Kaligrafi Nama) */}
        <RobloxAvatar
          position={[4.8, 0.35, 4.35]}
          rotationY={Math.PI}
          shirtColor="#ffffff"
          pantsColor="#1d4ed8"
          hairColor="#0f172a"
          tieColor="#1e40af"
          expression={expC}
          seated
          bounceY={jumpPanic + (frame < 674 ? idleBob : 0)}
          headRotX={frame >= 2069 && frame < 2463 ? 0.38 + Math.sin(frame * 0.3) * 0.06 : 0}
          rightArmRotX={frame >= 2069 && frame < 2463 ? -0.95 + Math.sin(frame * 0.7) * 0.16 : -0.3}
          holdingPen={frame >= 2069 && frame < 2463}
          ragdollProgress={frame >= 2468 ? ragdoll : 0}
        />

        {/* 3D VFX */}
        <SleepZzz position={[-4.8, 4.4, 4.2]} active={frame >= 171 && frame < 674} />
        <ExclamationPop position={[-4.8, 5.1, 4.2]} active={frame >= 1006 && frame < 1150} />
        <ExclamationPop position={[0, 5.1, 4.2]} active={frame >= 1006 && frame < 1150} />
        <ExclamationPop position={[4.8, 5.1, 4.2]} active={frame >= 1006 && frame < 1150} />
        <SweatDrops position={[-4.8, 4.2, 4.2]} active={frame >= 1220 && frame < 1590} />

        <CoughSoundwave triggerFrame={1722} />
        <CoughSoundwave triggerFrame={1762} />
        <CoughSoundwave triggerFrame={1818} />
      </ThreeCanvas>

      <ShortsOverlay segment={segment} isPanic={isPanic} />
    </AbsoluteFill>
  );
};
