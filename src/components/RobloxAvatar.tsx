import React from "react";

export type RobloxExpression =
  | "chill"
  | "sleepy"
  | "shocked"
  | "panic"
  | "focused"
  | "angry"
  | "oof";

export type RobloxAvatarProps = {
  position: [number, number, number];
  rotationY?: number;
  shirtColor: string;
  pantsColor: string;
  skinColor?: string;
  hairColor: string;
  tieColor?: string;
  glasses?: boolean;
  expression: RobloxExpression;
  headRotX?: number;
  headRotY?: number;
  leftArmRotX?: number;
  leftArmRotZ?: number;
  rightArmRotX?: number;
  rightArmRotZ?: number;
  bodyRotX?: number;
  bodyRotZ?: number;
  bounceY?: number;
  seated?: boolean;
  holdingStack?: boolean;
  holdingPen?: boolean;
  holdingMedicine?: boolean;
  ragdollProgress?: number;
};

const RobloxFace: React.FC<{ expression: RobloxExpression }> = ({ expression }) => {
  if (expression === "sleepy") {
    return (
      <group position={[0, 0, 0.56]}>
        <mesh position={[-0.2, 0.06, 0]}>
          <boxGeometry args={[0.22, 0.05, 0.03]} />
          <meshStandardMaterial color="#111827" roughness={0.3} />
        </mesh>
        <mesh position={[0.2, 0.06, 0]}>
          <boxGeometry args={[0.22, 0.05, 0.03]} />
          <meshStandardMaterial color="#111827" roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.16, 0.08, 0.03]} />
          <meshStandardMaterial color="#7f1d1d" roughness={0.3} />
        </mesh>
      </group>
    );
  }

  if (expression === "shocked" || expression === "panic") {
    return (
      <group position={[0, 0, 0.56]}>
        <mesh position={[-0.21, 0.1, 0]}>
          <boxGeometry args={[0.22, 0.24, 0.03]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh position={[-0.21, 0.1, 0.02]}>
          <boxGeometry args={[0.08, 0.08, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0.21, 0.1, 0]}>
          <boxGeometry args={[0.22, 0.24, 0.03]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh position={[0.21, 0.1, 0.02]}>
          <boxGeometry args={[0.08, 0.08, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[-0.21, 0.28, 0]} rotation={[0, 0, 0.25]}>
          <boxGeometry args={[0.22, 0.05, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0.21, 0.28, 0]} rotation={[0, 0, -0.25]}>
          <boxGeometry args={[0.22, 0.05, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[expression === "panic" ? 0.34 : 0.22, 0.22, 0.03]} />
          <meshStandardMaterial color="#450a0a" />
        </mesh>
      </group>
    );
  }

  if (expression === "angry") {
    return (
      <group position={[0, 0, 0.56]}>
        <mesh position={[-0.2, 0.08, 0]}>
          <boxGeometry args={[0.14, 0.14, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0.2, 0.08, 0]}>
          <boxGeometry args={[0.14, 0.14, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[-0.2, 0.22, 0.01]} rotation={[0, 0, -0.35]}>
          <boxGeometry args={[0.28, 0.06, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0.2, 0.22, 0.01]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[0.28, 0.06, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.32, 0.07, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      </group>
    );
  }

  if (expression === "oof") {
    return (
      <group position={[0, 0, 0.56]}>
        <mesh position={[-0.2, 0.1, 0]} rotation={[0, 0, 0.78]}>
          <boxGeometry args={[0.24, 0.06, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[-0.2, 0.1, 0]} rotation={[0, 0, -0.78]}>
          <boxGeometry args={[0.24, 0.06, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0.2, 0.1, 0]} rotation={[0, 0, 0.78]}>
          <boxGeometry args={[0.24, 0.06, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0.2, 0.1, 0]} rotation={[0, 0, -0.78]}>
          <boxGeometry args={[0.24, 0.06, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.28, 0.1, 0.03]} />
          <meshStandardMaterial color="#7f1d1d" />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[0, 0, 0.56]}>
      <mesh position={[-0.2, 0.1, 0]}>
        <boxGeometry args={[0.13, expression === "focused" ? 0.09 : 0.16, 0.03]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0.2, 0.1, 0]}>
        <boxGeometry args={[0.13, expression === "focused" ? 0.09 : 0.16, 0.03]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0, -0.16, 0]}>
        <boxGeometry args={[0.3, 0.06, 0.03]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
    </group>
  );
};

export const RobloxAvatar: React.FC<RobloxAvatarProps> = ({
  position,
  rotationY = 0,
  shirtColor,
  pantsColor,
  skinColor = "#f6d365",
  hairColor,
  tieColor,
  glasses = false,
  expression,
  headRotX = 0,
  headRotY = 0,
  leftArmRotX = 0,
  leftArmRotZ = 0,
  rightArmRotX = 0,
  rightArmRotZ = 0,
  bodyRotX = 0,
  bodyRotZ = 0,
  bounceY = 0,
  seated = false,
  holdingStack = false,
  holdingPen = false,
  holdingMedicine = false,
  ragdollProgress = 0,
}) => {
  const ragX = ragdollProgress * -1.45;
  const ragZ = ragdollProgress * 0.45;
  const ragDropY = ragdollProgress * -0.7;

  return (
    <group
      position={[position[0], position[1] + bounceY + ragDropY, position[2] + ragdollProgress * 1.1]}
      rotation={[bodyRotX + ragX, rotationY, bodyRotZ + ragZ]}
    >
      {/* Torso */}
      <mesh position={[0, 2.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 1.55, 0.8]} />
        <meshStandardMaterial color={shirtColor} roughness={0.25} metalness={0.04} />
      </mesh>

      {tieColor && (
        <mesh position={[0, 1.95, 0.42]} castShadow>
          <boxGeometry args={[0.22, 0.95, 0.05]} />
          <meshStandardMaterial color={tieColor} roughness={0.3} />
        </mesh>
      )}

      {/* Roblox Classic Cylindrical Bevel Head */}
      <group position={[0, 3.35, 0]} rotation={[headRotX, headRotY, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.56, 0.56, 1.02, 20]} />
          <meshStandardMaterial color={skinColor} roughness={0.28} metalness={0.02} />
        </mesh>
        <mesh position={[0, 0.52, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.56, 0.14, 20]} />
          <meshStandardMaterial color={hairColor} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.34, -0.15]} castShadow>
          <boxGeometry args={[1.18, 0.44, 0.92]} />
          <meshStandardMaterial color={hairColor} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.52, 0.25]} castShadow>
          <boxGeometry args={[1.15, 0.22, 0.55]} />
          <meshStandardMaterial color={hairColor} roughness={0.4} />
        </mesh>

        {glasses && (
          <group position={[0, 0.1, 0.6]}>
            <mesh position={[-0.22, 0, 0]}>
              <boxGeometry args={[0.32, 0.22, 0.04]} />
              <meshStandardMaterial color="#111827" roughness={0.2} wireframe />
            </mesh>
            <mesh position={[0.22, 0, 0]}>
              <boxGeometry args={[0.32, 0.22, 0.04]} />
              <meshStandardMaterial color="#111827" roughness={0.2} wireframe />
            </mesh>
            <mesh position={[0, 0.02, 0]}>
              <boxGeometry args={[0.14, 0.04, 0.04]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          </group>
        )}

        <RobloxFace expression={expression} />
      </group>

      {/* Left Arm */}
      <group position={[-1.08, 2.55, 0]} rotation={[leftArmRotX - ragdollProgress * 1.1, 0, leftArmRotZ - ragdollProgress * 0.5]}>
        <mesh position={[0, -0.58, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.58, 1.48, 0.58]} />
          <meshStandardMaterial color={shirtColor} roughness={0.25} />
        </mesh>
        <mesh position={[0, -1.25, 0]} castShadow>
          <boxGeometry args={[0.56, 0.32, 0.56]} />
          <meshStandardMaterial color={skinColor} roughness={0.3} />
        </mesh>
      </group>

      {/* Right Arm */}
      <group position={[1.08, 2.55, 0]} rotation={[rightArmRotX - ragdollProgress * 1.3, 0, rightArmRotZ + ragdollProgress * 0.6]}>
        <mesh position={[0, -0.58, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.58, 1.48, 0.58]} />
          <meshStandardMaterial color={shirtColor} roughness={0.25} />
        </mesh>
        <mesh position={[0, -1.25, 0]} castShadow>
          <boxGeometry args={[0.56, 0.32, 0.56]} />
          <meshStandardMaterial color={skinColor} roughness={0.3} />
        </mesh>

        {holdingStack && (
          <group position={[-0.45, -1.25, 0.55]}>
            <mesh castShadow>
              <boxGeometry args={[1.25, 0.42, 0.95]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <boxGeometry args={[1.0, 0.02, 0.14]} />
              <meshStandardMaterial color="#ef4444" />
            </mesh>
          </group>
        )}

        {holdingPen && (
          <group position={[0, -1.35, 0.35]} rotation={[Math.PI / 2.2, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.06, 0.06, 0.78, 8]} />
              <meshStandardMaterial color="#2563eb" roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.42, 0]}>
              <coneGeometry args={[0.06, 0.14, 8]} />
              <meshStandardMaterial color="#e5e7eb" metalness={0.5} />
            </mesh>
          </group>
        )}

        {holdingMedicine && (
          <group position={[0, -1.35, 0.45]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.18, 0.18, 0.55, 12]} />
              <meshStandardMaterial color="#16a34a" roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.32, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.14, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.2} />
            </mesh>
          </group>
        )}
      </group>

      {/* Legs */}
      <group position={[-0.38, 1.2, 0]} rotation={[seated ? -Math.PI / 2 : 0, 0, 0]}>
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 1.35, 0.68]} />
          <meshStandardMaterial color={pantsColor} roughness={0.3} />
        </mesh>
      </group>
      <group position={[0.38, 1.2, 0]} rotation={[seated ? -Math.PI / 2 : 0, 0, 0]}>
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 1.35, 0.68]} />
          <meshStandardMaterial color={pantsColor} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
};
