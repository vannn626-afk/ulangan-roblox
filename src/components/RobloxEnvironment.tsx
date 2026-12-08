import React, { useMemo, useRef, useLayoutEffect } from "react";
import * as THREE from "three";
import { interpolate, useCurrentFrame } from "remotion";

const StudsGrid: React.FC = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const studs = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -8; x <= 8; x += 2) {
      for (let z = -8; z <= 8; z += 2) {
        arr.push([x, 0.04, z]);
      }
    }
    return arr;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    if (!meshRef.current) return;
    studs.forEach(([x, y, z], i) => {
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [studs, dummy]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, studs.length]} receiveShadow>
      <cylinderGeometry args={[0.24, 0.24, 0.08, 10]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.25} />
    </instancedMesh>
  );
};

export const RobloxEnvironment: React.FC<{
  isPanic: boolean;
  doorOpenProgress: number;
  clockFastSpin: boolean;
  showExamPapers: boolean;
}> = ({ isPanic, doorOpenProgress, clockFastSpin, showExamPapers }) => {
  const frame = useCurrentFrame();

  const fanRotY = frame * (isPanic ? 0.26 : 0.09);
  const clockAngle = clockFastSpin
    ? -((frame - 2145) * 0.28)
    : -(frame * 0.005);

  const doorAngle = interpolate(doorOpenProgress, [0, 1], [0, -Math.PI * 0.62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sirenSpin = frame * 0.35;

  return (
    <group>
      {/* Roblox Baseplate Classroom Floor */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <boxGeometry args={[20, 0.5, 20]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.03} />
      </mesh>
      <StudsGrid />

      {/* Front Wall (Chalkboard Side) */}
      <mesh position={[0, 4.5, -8.5]} receiveShadow>
        <boxGeometry args={[20, 9, 0.6]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.35} />
      </mesh>
      {/* Wall Trim */}
      <mesh position={[0, 0.6, -8.15]} receiveShadow>
        <boxGeometry args={[20, 1.2, 0.15]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.3} />
      </mesh>

      {/* Left Wall with Afternoon Window */}
      <mesh position={[-9.5, 1.6, 0]} receiveShadow>
        <boxGeometry args={[0.6, 3.2, 17]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.35} />
      </mesh>
      <mesh position={[-9.5, 7.6, 0]} receiveShadow>
        <boxGeometry args={[0.6, 2.8, 17]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.35} />
      </mesh>
      <mesh position={[-9.5, 4.7, -5.5]} receiveShadow>
        <boxGeometry args={[0.6, 3.2, 6]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.35} />
      </mesh>
      <mesh position={[-9.5, 4.7, 5.5]} receiveShadow>
        <boxGeometry args={[0.6, 3.2, 6]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.35} />
      </mesh>
      {/* Window Glass Glow */}
      <mesh position={[-9.55, 4.7, 0]}>
        <boxGeometry args={[0.15, 3.1, 5.2]} />
        <meshStandardMaterial
          color={isPanic ? "#7f1d1d" : "#fde68a"}
          emissive={isPanic ? "#dc2626" : "#fbbf24"}
          emissiveIntensity={isPanic ? 0.5 : 0.9}
        />
      </mesh>
      {/* Warm Afternoon Sunbeam Shafts */}
      {!isPanic && (
        <mesh position={[-5.2, 2.8, 0.2]} rotation={[0, 0, -0.58]}>
          <boxGeometry args={[10, 0.15, 4.5]} />
          <meshBasicMaterial color="#fef08a" transparent opacity={0.14} />
        </mesh>
      )}

      {/* Classroom Door (Front Right) */}
      <group position={[7.2, 0, -8.1]} rotation={[0, doorAngle, 0]}>
        <mesh position={[1.2, 2.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 5.6, 0.25]} />
          <meshStandardMaterial color="#92400e" roughness={0.3} />
        </mesh>
        <mesh position={[2.0, 2.7, 0.2]}>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.6} roughness={0.2} />
        </mesh>
      </group>

      {/* Green Chalkboard */}
      <group position={[0, 4.4, -8.05]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[9.4, 3.8, 0.2]} />
          <meshStandardMaterial color="#14532d" roughness={0.5} />
        </mesh>
        <mesh position={[0, -2.0, 0.15]} castShadow>
          <boxGeometry args={[9.8, 0.25, 0.45]} />
          <meshStandardMaterial color="#78350f" roughness={0.3} />
        </mesh>
        <mesh position={[0, 2.0, 0.05]}>
          <boxGeometry args={[9.8, 0.22, 0.25]} />
          <meshStandardMaterial color="#78350f" roughness={0.3} />
        </mesh>
      </group>

      {/* Wall Clock above Chalkboard */}
      <group position={[5.8, 6.2, -8.05]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.85, 0.85, 0.2, 20]} />
          <meshStandardMaterial color="#1e293b" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.72, 0.72, 0.04, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <group position={[0, 0, 0.16]} rotation={[0, 0, clockAngle]}>
          <mesh position={[0, 0.26, 0]}>
            <boxGeometry args={[0.08, 0.52, 0.04]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
        </group>
        <group position={[0, 0, 0.15]} rotation={[0, 0, clockAngle / 12]}>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.1, 0.36, 0.04]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
        </group>
      </group>

      {/* Ceiling Fan */}
      <group position={[0, 8.2, 0.5]} rotation={[0, fanRotY, 0]}>
        <mesh>
          <cylinderGeometry args={[0.38, 0.38, 0.35, 16]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.25} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
            <mesh position={[1.8, -0.05, 0]} castShadow>
              <boxGeometry args={[3.2, 0.08, 0.55]} />
              <meshStandardMaterial color="#94a3b8" roughness={0.3} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Red Bunker Emergency Siren */}
      {isPanic && (
        <group position={[0, 7.6, -3.5]} rotation={[0, sirenSpin, 0]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.5, 0.65, 14]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#dc2626"
              emissiveIntensity={2.2}
            />
          </mesh>
          <pointLight position={[0, -0.5, 0]} color="#ef4444" intensity={25} distance={22} />
        </group>
      )}

      {/* Teacher Desk */}
      <group position={[0, 0, -5.0]}>
        <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.25, 2.0]} />
          <meshStandardMaterial color="#b45309" roughness={0.28} />
        </mesh>
        <mesh position={[-1.9, 0.95, 0]} castShadow>
          <boxGeometry args={[0.3, 1.9, 1.8]} />
          <meshStandardMaterial color="#78350f" roughness={0.3} />
        </mesh>
        <mesh position={[1.9, 0.95, 0]} castShadow>
          <boxGeometry args={[0.3, 1.9, 1.8]} />
          <meshStandardMaterial color="#78350f" roughness={0.3} />
        </mesh>
      </group>

      {/* Back Row Desks & Chairs (Si A: -4.8, Si B: 0, Si C: +4.8) */}
      {[-4.8, 0, 4.8].map((dx, idx) => (
        <group key={idx} position={[dx, 0, 2.8]}>
          {/* Desk */}
          <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.4, 0.22, 1.8]} />
            <meshStandardMaterial color="#d97706" roughness={0.28} />
          </mesh>
          <mesh position={[-1.5, 0.92, -0.7]} castShadow>
            <boxGeometry args={[0.22, 1.85, 0.22]} />
            <meshStandardMaterial color="#475569" metalness={0.3} />
          </mesh>
          <mesh position={[1.5, 0.92, -0.7]} castShadow>
            <boxGeometry args={[0.22, 1.85, 0.22]} />
            <meshStandardMaterial color="#475569" metalness={0.3} />
          </mesh>
          <mesh position={[-1.5, 0.92, 0.7]} castShadow>
            <boxGeometry args={[0.22, 1.85, 0.22]} />
            <meshStandardMaterial color="#475569" metalness={0.3} />
          </mesh>
          <mesh position={[1.5, 0.92, 0.7]} castShadow>
            <boxGeometry args={[0.22, 1.85, 0.22]} />
            <meshStandardMaterial color="#475569" metalness={0.3} />
          </mesh>

          {/* Chair */}
          <group position={[0, 0, 1.55]}>
            <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.6, 0.18, 1.4]} />
              <meshStandardMaterial color="#92400e" roughness={0.3} />
            </mesh>
            <mesh position={[0, 2.0, 0.62]} castShadow>
              <boxGeometry args={[1.6, 1.75, 0.18]} />
              <meshStandardMaterial color="#92400e" roughness={0.3} />
            </mesh>
            <mesh position={[-0.68, 0.52, -0.55]}>
              <boxGeometry args={[0.16, 1.05, 0.16]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
            <mesh position={[0.68, 0.52, -0.55]}>
              <boxGeometry args={[0.16, 1.05, 0.16]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
            <mesh position={[-0.68, 0.52, 0.55]}>
              <boxGeometry args={[0.16, 1.05, 0.16]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
            <mesh position={[0.68, 0.52, 0.55]}>
              <boxGeometry args={[0.16, 1.05, 0.16]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
          </group>

          {/* Exam Paper */}
          {showExamPapers && (
            <group position={[0, 1.98, 0]}>
              <mesh receiveShadow>
                <boxGeometry args={[1.4, 0.04, 1.1]} />
                <meshStandardMaterial color="#ffffff" roughness={0.4} />
              </mesh>
              {idx === 2 && (
                <mesh position={[0, 0.03, -0.35]}>
                  <boxGeometry args={[0.95, 0.02, 0.14]} />
                  <meshStandardMaterial color="#2563eb" />
                </mesh>
              )}
            </group>
          )}
        </group>
      ))}
    </group>
  );
};
