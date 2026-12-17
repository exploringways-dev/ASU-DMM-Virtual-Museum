import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Center, Bounds } from '@react-three/drei';

function StatueModel({ modelPath, modelRotation = [0, 0, 0] }) {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current && !hovered) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Center>
        <primitive object={scene} rotation={modelRotation} />
      </Center>
    </group>
  );
}

export default function ModelViewer({ modelPath, modelRotation }) {
  return (
    <div className="viewer-box">
      <Canvas camera={{ position: [0, 1.5, 4], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <StatueModel
              modelPath={modelPath}
              modelRotation={modelRotation}
            />
          </Bounds>
        </Suspense>
        <OrbitControls makeDefault enableDamping enablePan={false}
        minDistance={1.5} maxDistance={2}/>
      </Canvas>
    </div>
  );
}