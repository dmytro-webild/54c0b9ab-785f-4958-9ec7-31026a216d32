"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, createPortal, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

type InteractiveModelCanvasProps = {
  model: ReactNode;
  autoRotate?: number;
  scale?: number;
  className?: string;
};

const shapeOf = (root: THREE.Object3D) => {
  let id = "";
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    id += mesh.isMesh ? `${mesh.id}:${mesh.geometry.id},` : `${o.id},`;
  });
  return id;
};

function ModelContainer({ model, autoRotate = 0.6, scale = 1 }: { model: ReactNode; autoRotate?: number; scale?: number }) {
  const holder = useMemo(() => new THREE.Group(), []);
  const [build, setBuild] = useState(0);
  const seen = useRef("");
  const groupRef = useRef<THREE.Group>(null);
  const rotationYRef = useRef(0.4);
  const rotationXRef = useRef(0.15);
  const isDragging = useRef(false);
  const previousPointer = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!holder.children.length) return;
    const id = shapeOf(holder);
    if (id === seen.current) return;
    seen.current = id;
    setBuild((n) => n + 1);
  });

  const processedHolder = useMemo(() => {
    if (!build) return holder;
    const clone = holder.clone(true);
    clone.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(clone);
    const dims = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    clone.position.sub(center);
    const wrapper = new THREE.Group();
    wrapper.add(clone);
    const maxDim = Math.max(dims.x, dims.y, dims.z, 1e-4);
    wrapper.scale.setScalar((2.2 / maxDim) * scale);
    return wrapper;
  }, [holder, build, scale]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    if (!isDragging.current) {
      velocity.current.x *= 0.94;
      velocity.current.y *= 0.94;
      rotationYRef.current += velocity.current.x + autoRotate * delta * 0.5;
      rotationXRef.current += velocity.current.y;
      rotationXRef.current = Math.max(-0.6, Math.min(0.8, rotationXRef.current));
    }

    group.rotation.y = rotationYRef.current;
    group.rotation.x = rotationXRef.current;
  });

  const { gl } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    let activePointerId: number | null = null;

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      activePointerId = e.pointerId;
      previousPointer.current = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current || e.pointerId !== activePointerId) return;
      const dx = e.clientX - previousPointer.current.x;
      const dy = e.clientY - previousPointer.current.y;

      const sensitivity = 0.006;
      velocity.current = { x: dx * sensitivity, y: dy * sensitivity };
      rotationYRef.current += dx * sensitivity;
      rotationXRef.current += dy * sensitivity;
      rotationXRef.current = Math.max(-0.6, Math.min(0.8, rotationXRef.current));

      previousPointer.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerId === activePointerId) {
        isDragging.current = false;
        activePointerId = null;
        try {
          canvas.releasePointerCapture?.(e.pointerId);
        } catch {
          // ignore
        }
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [gl]);

  return (
    <>
      {createPortal(model, holder)}
      {build > 0 && (
        <group ref={groupRef}>
          <primitive object={processedHolder} />
        </group>
      )}
    </>
  );
}

function StudioLighting() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={[0.05, 0.08, 0.06]} />
      <Lightformer form="rect" intensity={3} position={[0, 8, 4]} rotation-x={Math.PI / 3} scale={[10, 5, 1]} />
      <Lightformer form="rect" intensity={2.5} position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[3, 8, 1]} />
      <Lightformer form="rect" intensity={2.5} position={[6, 2, 2]} rotation-y={-Math.PI / 2} scale={[3, 8, 1]} />
      <Lightformer form="rect" intensity={1.5} position={[0, -4, 4]} scale={[8, 4, 1]} />
    </Environment>
  );
}

export default function InteractiveModelCanvas({
  model,
  autoRotate = 0.6,
  scale = 1,
  className = "",
}: InteractiveModelCanvasProps) {
  return (
    <div className={`relative size-full cursor-grab active:cursor-grabbing ${className}`}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 1.2, 5.5], fov: 38, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
        style={{ width: "100%", height: "100%", pointerEvents: "auto" }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} />
        <directionalLight position={[-5, 4, -5]} intensity={0.6} />
        <Suspense fallback={null}>
          <StudioLighting />
          <ModelContainer model={model} autoRotate={autoRotate} scale={scale} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-[var(--radius)] border border-[color-mix(in_srgb,var(--deep-foreground)_15%,transparent)] bg-[color-mix(in_srgb,var(--deep)_80%,transparent)] px-3 py-1.5 font-mono text-[length:var(--text-label)] uppercase leading-none text-[color-mix(in_srgb,var(--deep-foreground)_88%,transparent)] backdrop-blur-sm">
        <svg viewBox="0 0 24 24" className="size-3.5 animate-pulse text-accent" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v20M2 12h20M7 7l10 10M17 7L7 17" />
        </svg>
        3D-Modell drehen & bewegen
      </div>
    </div>
  );
}
