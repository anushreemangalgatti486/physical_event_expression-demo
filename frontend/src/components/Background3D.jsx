import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";

function RotatingCore() {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 1]} />
        <meshStandardMaterial 
          color="#0f7a72" 
          wireframe 
          transparent 
          opacity={0.4} 
        />
        {/* Inner solid sphere */}
        <Sphere args={[1.5, 32, 32]}>
          <MeshDistortMaterial 
            color="#193347" 
            distort={0.4} 
            speed={2} 
            roughness={0.2} 
          />
        </Sphere>
      </mesh>
    </Float>
  );
}

export default function Background3D() {
  return (
    <div className="background-3d-container">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ce7a1f" />
        <directionalLight position={[-10, -10, 10]} intensity={1} color="#2b8d57" />
        
        <RotatingCore />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
}
