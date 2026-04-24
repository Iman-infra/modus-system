'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';

function RazorModel({ mouse }) {
  const mesh = useRef();
  
  useFrame((state) => {
    if (!mesh.current) return;
    
    // Follow mouse with some lag/smoothing
    const targetX = mouse.current[0] * 2;
    const targetY = mouse.current[1] * 2;
    
    mesh.current.position.x += (targetX - mesh.current.position.x) * 0.05;
    mesh.current.position.y += (targetY - mesh.current.position.y) * 0.05;
    
    // Rotation based on position
    mesh.current.rotation.x = mesh.current.position.y * 0.5;
    mesh.current.rotation.y = mesh.current.position.x * 0.5 + state.clock.getElapsedTime() * 0.2;
  });

  return (
    <group ref={mesh}>
      {/* Handle */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[0.1, 1.5, 0.05]} />
        <meshStandardMaterial color="#1A1A1A" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Blade */}
      <mesh position={[0, 0.5, 0.05]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.08, 1.2, 0.01]} />
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.1} />
      </mesh>
      {/* Pivot */}
      <mesh position={[0, 0, 0.03]}>
        <cylinderGeometry args={[0.04, 0.04, 0.08, 16]} rotation={[Math.PI/2, 0, 0]} />
        <meshStandardMaterial color="#C5A028" metalness={1} />
      </mesh>
    </group>
  );
}

export default function Razor3D() {
  const mouse = useRef([0, 0]);

  return (
    <div className="absolute inset-0 z-0 opacity-60">
      <Canvas
        onMouseMove={(e) => {
          mouse.current = [
            (e.clientX / window.innerWidth) * 2 - 1,
            -(e.clientY / window.innerHeight) * 2 + 1,
          ];
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#D4AF37" />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
          <RazorModel mouse={mouse} />
        </Float>

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
