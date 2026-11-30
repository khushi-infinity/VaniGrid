"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { createCaseGeometry, createStrapGeometry } from "@/lib/geometry";
import { WatchScreen } from "./WatchScreen";

const TITANIUM = {
  color: "#2c2e31",
  metalness: 1,
  roughness: 0.34,
  envMapIntensity: 1.2,
} as const;

/**
 * The protagonist: a fully procedural premium smartwatch.
 * Rounded-titanium case, polished chamfer, sapphire crystal, knurled crown,
 * side button, ceramic sensor back and a swept fluoroelastomer band.
 */
export function Watch() {
  const caseGeo = useMemo(() => createCaseGeometry(1.86, 2.2, 0.36, 0.26, 0.05), []);
  const chamferGeo = useMemo(() => createCaseGeometry(1.93, 2.27, 0.39, 0.014, 0.02), []);
  const bezelGeo = useMemo(() => createCaseGeometry(1.7, 2.04, 0.3, 0.012, 0.016), []);
  const glassGeo = useMemo(() => createCaseGeometry(1.68, 2.02, 0.3, 0.008, 0.024), []);
  const backGeo = useMemo(() => createCaseGeometry(1.78, 2.12, 0.35, 0.01, 0.018), []);

  // A compact closed band: both ends tuck behind the case rather than trailing
  // off-frame, so the whole watch composes inside the viewport.
  const strapTopGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.0, 0.02),
      new THREE.Vector3(0, 1.32, -0.06),
      new THREE.Vector3(0, 1.58, -0.36),
      new THREE.Vector3(0, 1.68, -0.78),
      new THREE.Vector3(0, 1.58, -1.14),
      new THREE.Vector3(0, 1.36, -1.4),
    ]);
    return createStrapGeometry(curve, 1.12, 0.16, 64);
  }, []);

  const strapBottomGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.0, 0.02),
      new THREE.Vector3(0, -1.34, -0.06),
      new THREE.Vector3(0, -1.62, -0.4),
      new THREE.Vector3(0, -1.72, -0.86),
      new THREE.Vector3(0, -1.62, -1.26),
      new THREE.Vector3(0, -1.42, -1.58),
    ]);
    return createStrapGeometry(curve, 1.12, 0.16, 64);
  }, []);

  const knurl = useMemo(() => new Array(5).fill(0).map((_, i) => 0.955 + i * 0.026), []);

  return (
    <group>
      {/* ---------- Strap ---------- */}
      <mesh geometry={strapTopGeo} castShadow={false} receiveShadow={false}>
        <meshPhysicalMaterial
          color="#141416"
          roughness={0.62}
          metalness={0.06}
          sheen={0.6}
          sheenColor="#2a2a2c"
          sheenRoughness={0.7}
          envMapIntensity={0.55}
        />
      </mesh>
      <mesh geometry={strapBottomGeo}>
        <meshPhysicalMaterial
          color="#141416"
          roughness={0.62}
          metalness={0.06}
          sheen={0.6}
          sheenColor="#2a2a2c"
          sheenRoughness={0.7}
          envMapIntensity={0.55}
        />
      </mesh>

      {/* stitch-free keeper detail */}
      <mesh position={[0, -1.66, -1.16]} rotation={[0.58, 0, 0]}>
        <boxGeometry args={[1.14, 0.06, 0.26]} />
        <meshStandardMaterial color="#0e0e0f" roughness={0.75} metalness={0.1} />
      </mesh>

      {/* ---------- Lugs ---------- */}
      <RoundedBox
        args={[1.06, 0.34, 0.3]}
        radius={0.09}
        smoothness={4}
        position={[0, 1.03, -0.02]}
      >
        <meshPhysicalMaterial {...TITANIUM} roughness={0.42} />
      </RoundedBox>
      <RoundedBox
        args={[1.06, 0.34, 0.3]}
        radius={0.09}
        smoothness={4}
        position={[0, -1.03, -0.02]}
      >
        <meshPhysicalMaterial {...TITANIUM} roughness={0.42} />
      </RoundedBox>

      {/* ---------- Case ---------- */}
      <mesh geometry={caseGeo}>
        <meshPhysicalMaterial
          color="#35383c"
          metalness={1}
          roughness={0.31}
          clearcoat={0.4}
          clearcoatRoughness={0.4}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* polished chamfer around the crystal */}
      <mesh geometry={chamferGeo} position={[0, 0, 0.165]}>
        <meshPhysicalMaterial
          color="#8d9298"
          metalness={1}
          roughness={0.14}
          envMapIntensity={2}
        />
      </mesh>

      {/* ceramic back */}
      <mesh geometry={backGeo} position={[0, 0, -0.183]}>
        <meshPhysicalMaterial
          color="#0b0b0c"
          metalness={0.25}
          roughness={0.42}
          clearcoat={0.6}
          clearcoatRoughness={0.35}
          envMapIntensity={0.7}
        />
      </mesh>

      {/* heart-rate sensor */}
      <mesh position={[0, 0, -0.198]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.27, 0.27, 0.016, 48]} />
        <meshPhysicalMaterial
          color="#08090a"
          metalness={0.4}
          roughness={0.16}
          clearcoat={1}
          envMapIntensity={1.4}
        />
      </mesh>
      <mesh position={[0, 0, -0.203]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.215, 0.008, 12, 64]} />
        <meshStandardMaterial color="#5f6367" metalness={1} roughness={0.28} />
      </mesh>

      {/* ---------- Display stack ---------- */}
      <mesh geometry={bezelGeo} position={[0, 0, 0.19]}>
        <meshStandardMaterial color="#0a0a0b" roughness={0.4} metalness={0.5} />
      </mesh>

      <WatchScreen />

      {/* sapphire crystal — sits proud of the case, catches reflections */}
      <mesh geometry={glassGeo} position={[0, 0, 0.248]} renderOrder={2}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.06}
          roughness={0.02}
          clearcoat={1}
          clearcoatRoughness={0.02}
          transparent
          opacity={0.07}
          depthWrite={false}
          envMapIntensity={1.9}
          ior={1.77}
        />
      </mesh>

      {/* ---------- Crown ---------- */}
      <group position={[0, 0.5, 0.01]}>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0.9, 0, 0]}>
          <cylinderGeometry args={[0.075, 0.075, 0.12, 32]} />
          <meshStandardMaterial color="#1a1b1d" metalness={1} roughness={0.35} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[1.01, 0, 0]}>
          <cylinderGeometry args={[0.113, 0.113, 0.185, 64]} />
          <meshPhysicalMaterial
            color="#33363a"
            metalness={1}
            roughness={0.26}
            clearcoat={0.5}
            envMapIntensity={1.5}
          />
        </mesh>
        {knurl.map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.114, 0.0045, 8, 48]} />
            <meshStandardMaterial color="#0f1011" metalness={1} roughness={0.5} />
          </mesh>
        ))}
        {/* polished crown face + accent ring */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[1.11, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.012, 48]} />
          <meshStandardMaterial color="#9aa0a6" metalness={1} roughness={0.12} />
        </mesh>
        <mesh position={[0.925, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.086, 0.008, 8, 48]} />
          <meshStandardMaterial color="#e9e9e9" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

      {/* ---------- Side button ---------- */}
      <RoundedBox
        args={[0.07, 0.34, 0.19]}
        radius={0.03}
        smoothness={4}
        position={[0.94, -0.3, 0.01]}
      >
        <meshPhysicalMaterial
          color="#3a3d41"
          metalness={1}
          roughness={0.24}
          clearcoat={0.6}
          envMapIntensity={1.6}
        />
      </RoundedBox>

      {/* ---------- Microphone / speaker slit ---------- */}
      <mesh position={[-0.935, 0.22, 0.02]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.014, 0.46, 0.12]} />
        <meshStandardMaterial color="#08090a" roughness={0.8} metalness={0.2} />
      </mesh>
    </group>
  );
}
