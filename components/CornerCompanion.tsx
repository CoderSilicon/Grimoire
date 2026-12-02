"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, Environment } from "@react-three/drei";
import * as THREE from "three";

function CompanionModel() {
  const group = useRef<THREE.Group>(null);
  // Load your Blender model from public/companion.glb
  const { scene, animations } = useGLTF("/companion.glb");
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    // Automatically play the first animation exported from Blender
    if (names.length > 0 && actions[names[0]]) {
      actions[names[0]]?.reset().fadeIn(0.5).play();
    }
  }, [actions, names]);

  // Optional: subtle mouse-follow or gentle idle breathing
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <primitive
      ref={group}
      object={scene}
      scale={1.2}
      position={[0, 2, 5]}
    />
  );
}

export default function CornerCompanion() {
  return (
    <div
      className="fixed bottom-4 right-4 z-50 h-48 w-48 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 3, 4], fov: 45 }}
        gl={{ alpha: true, antialias: true }} // alpha: true makes the background transparent
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 5, 4]} intensity={2} color="#ffdfa8" />
        <CompanionModel />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/companion.glb");
