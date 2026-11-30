"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { samplePose } from "@/lib/poses";
import { scrollState } from "@/lib/store";
import { Watch } from "./Watch";

const damp = THREE.MathUtils.damp;

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return mobile;
}

/** Static studio of softboxes — no network HDRs, fully monochrome. */
function Studio({ mobile }: { mobile: boolean }) {
  const res = mobile ? 128 : 256;
  return (
    <>
      <ambientLight intensity={0.3} />
      {!mobile && (
        <directionalLight position={[-4.2, -1.2, 3.4]} intensity={0.6} color="#cfd4da" />
      )}
      <directionalLight position={[0, 0.4, -6]} intensity={1.3} color="#ffffff" />
      <directionalLight position={[-2.6, 2.2, -3.4]} intensity={0.9} color="#ffffff" />

      <Environment resolution={res} frames={1}>
        <color attach="background" args={["#040404"]} />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffffff"
          scale={[9, 2.2, 1]}
          position={[0, 5.4, -3.4]}
          rotation={[0.28, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#ffffff"
          scale={[3.4, 7, 1]}
          position={[-6, 0.4, 2.2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#c9ced4"
          scale={[3, 6, 1]}
          position={[6, -0.4, 1.4]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          color="#ffffff"
          scale={2.6}
          position={[0, -5, 2.4]}
        />
        <Lightformer
          form="rect"
          intensity={0.7}
          color="#8a8f95"
          scale={[5, 5, 1]}
          position={[0, 0, -7]}
        />
      </Environment>
    </>
  );
}

function Rig({ mobile }: { mobile: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(0, 0.06, 0));
  const initialised = useRef(false);
  const keyLight = useRef<THREE.DirectionalLight>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const aspect = state.size.width > 1 && state.size.height > 1
      ? state.size.width / state.size.height
      : 16 / 9;
    const target = samplePose(scrollState.progress, mobile, aspect);
    const g = outer.current;

    if (g) {
      if (!initialised.current) {
        g.position.set(...target.pos);
        g.rotation.set(...target.rot);
        camera.position.set(...target.cam);
        look.current.set(...target.look);
        initialised.current = true;
      }

      g.position.x = damp(g.position.x, target.pos[0], 6.5, dt);
      g.position.y = damp(g.position.y, target.pos[1], 6.5, dt);
      g.position.z = damp(g.position.z, target.pos[2], 6.5, dt);

      g.rotation.x = damp(g.rotation.x, target.rot[0], 6.5, dt);
      g.rotation.y = damp(g.rotation.y, target.rot[1], 6.5, dt);
      g.rotation.z = damp(g.rotation.z, target.rot[2], 6.5, dt);
    }

    if (inner.current) {
      // barely-there life so the object never feels like a frozen render
      inner.current.rotation.z = Math.sin(t * 0.43) * 0.012;
      inner.current.rotation.x = Math.sin(t * 0.31 + 1.2) * 0.008;
      inner.current.position.y = Math.sin(t * 0.62) * 0.014;
    }

    // camera + subtle pointer parallax
    const px = state.pointer.x * (mobile ? 0.035 : 0.075);
    const py = state.pointer.y * (mobile ? 0.025 : 0.055);
    camera.position.x = damp(camera.position.x, target.cam[0] + px, 4.5, dt);
    camera.position.y = damp(camera.position.y, target.cam[1] + py, 4.5, dt);
    camera.position.z = damp(camera.position.z, target.cam[2], 4.5, dt);

    look.current.x = damp(look.current.x, target.look[0], 5, dt);
    look.current.y = damp(look.current.y, target.look[1], 5, dt);
    look.current.z = damp(look.current.z, target.look[2], 5, dt);
    camera.lookAt(look.current);

    if (keyLight.current) {
      keyLight.current.intensity = damp(
        keyLight.current.intensity,
        0.25 + target.light * 1.55,
        4,
        dt,
      );
    }
  });

  return (
    <>
      <directionalLight ref={keyLight} position={[3.4, 4.6, 5.2]} intensity={1.6} />
      <group ref={outer}>
        <group ref={inner}>
          <Watch />
        </group>
      </group>
    </>
  );
}

export default function WatchStage() {
  const mobile = useIsMobile();

  // Some browsers defer the first ResizeObserver callback until the tab is
  // visible; nudge the measured canvas so the renderer is always sized.
  useEffect(() => {
    const nudge = () => window.dispatchEvent(new Event("resize"));
    const raf = requestAnimationFrame(nudge);
    const t1 = window.setTimeout(nudge, 260);
    const t2 = window.setTimeout(nudge, 1200);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, mobile ? 1.35 : 1.8]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ fov: 26, near: 0.1, far: 60, position: [0, 0.06, 6.7] }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        style={{ position: "absolute", inset: 0 }}
      >
        <Suspense fallback={null}>
          <Studio mobile={mobile} />
          <Rig mobile={mobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
