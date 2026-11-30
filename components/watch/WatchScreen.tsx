"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { demoState, screenAt, scrollState, type ScreenState } from "@/lib/store";
import { SCREEN_H, SCREEN_W, paintScreen } from "@/lib/screenPainter";

const TRANSITION_MS = 380;

/**
 * Live canvas texture for the watch face. Reads the shared scroll state so the
 * display changes without re-rendering the React tree.
 */
export function WatchScreen() {
  const meshRef = useRef<THREE.Mesh>(null);
  const textureRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = SCREEN_W;
    canvas.height = SCREEN_H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    textureRef.current = texture;
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      mat.map = texture;
      mat.needsUpdate = true;
    }

    let raf = 0;
    let last = 0;
    let current: ScreenState = "off";
    let previous: ScreenState | null = null;
    let flipAt = 0;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / 30) return;
      last = now;

      const next = demoState.screen ?? screenAt(scrollState.progress);
      if (next !== current) {
        previous = current;
        current = next;
        flipAt = now;
      }

      const blend = Math.min(1, (now - flipAt) / TRANSITION_MS);
      paintScreen(ctx, now / 1000, current, previous, blend);
      texture.needsUpdate = true;
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      texture.dispose();
    };
  }, []);

  return (
    <mesh ref={meshRef} position={[0, 0, 0.236]} renderOrder={1}>
      <planeGeometry args={[1.56, 1.95]} />
      <meshBasicMaterial toneMapped={false} color="#ffffff" />
    </mesh>
  );
}
