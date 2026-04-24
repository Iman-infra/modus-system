'use client';

import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function HighFidelityScissors() {
  const group = useRef();
  const topBlade = useRef();
  const bottomBlade = useRef();

  useFrame((state) => {
    if (!group.current) return;
    
    // Snip animation based on scroll progress
    const scroll = ScrollTrigger.getAll()[0]?.progress || 0;
    const snipAngle = Math.abs(Math.sin(scroll * Math.PI * 20)) * 0.4;
    
    topBlade.current.rotation.z = THREE.MathUtils.lerp(topBlade.current.rotation.z, -snipAngle, 0.1);
    bottomBlade.current.rotation.z = THREE.MathUtils.lerp(bottomBlade.current.rotation.z, snipAngle, 0.1);

    // Subtle floating rotation
    group.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.2;
    group.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <group ref={group} scale={2} position={[2.5, 0, 0]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <group position={[-1, 0, 0]}>
          {/* Top Blade: Brushed Gold/Steel */}
          <mesh ref={topBlade} position={[0.5, 0, 0]}>
            <boxGeometry args={[2.5, 0.06, 0.04]} />
            <meshStandardMaterial color="#C5A059" metalness={1} roughness={0.1} />
          </mesh>
          {/* Bottom Blade */}
          <mesh ref={bottomBlade} position={[0.5, 0, 0]}>
            <boxGeometry args={[2.5, 0.06, 0.04]} />
            <meshStandardMaterial color="#C5A059" metalness={1} roughness={0.1} />
          </mesh>
          {/* Finger Rings: Obsidian Steel */}
          <mesh position={[-1, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.3, 0.05, 16, 64]} />
            <meshStandardMaterial color="#111" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[-1, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.3, 0.05, 16, 64]} />
            <meshStandardMaterial color="#111" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Pivot Screw: Gold */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.2, 32]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#C5A059" metalness={1} roughness={0.1} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      <Canvas dpr={[1, 2]} shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
        <Environment preset="studio" />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1} castShadow />
        <HighFidelityScissors />
      </Canvas>
    </div>
  );
}
