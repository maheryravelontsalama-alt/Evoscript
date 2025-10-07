import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text3D, Center, Float } from '@react-three/drei';

const EvoScriptText = () => {
  const ref = useRef<any>();
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.005;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <Center>
        <Text3D
          ref={ref}
          font="/fonts/Poppins_Bold.json"
          height={0.2}
          size={1}
        >
          EvoScript
          <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>
    </Float>
  );
};

const Logo3D: React.FC = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, 0, 5]} intensity={1.5} color="#FFD700" />
      <EvoScriptText />
    </Canvas>
  );
};

export default Logo3D;
