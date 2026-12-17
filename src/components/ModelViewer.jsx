import { Suspense, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Center, Html } from '@react-three/drei';

function StatueModel({ modelPath, modelRotation = [0, 0, 0], isDraggingRef }) {
  const { scene } = useGLTF(modelPath);
  const { camera, controls } = useThree();
  const groupRef = useRef();
  const isHoveredRef = useRef(false);
  const [rx, ry, rz] = modelRotation;

  useEffect(() => {
    if (!groupRef.current) return;

    groupRef.current.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(groupRef.current);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const fov = THREE.MathUtils.degToRad(camera.fov);
    const fitHeightDist = size.y / (2 * Math.tan(fov / 2));
    const fitWidthDist = size.x / (2 * Math.tan(fov / 2) * (camera.aspect || 1));
    const distance = Math.max(fitHeightDist, fitWidthDist) * 1.3 + size.z / 2;

    if (distance > 0 && Number.isFinite(distance)) {
      camera.near = distance / 100;
      camera.far = distance * 100;
      camera.position.set(center.x, center.y + size.y * 0.1, center.z + distance);
      camera.updateProjectionMatrix();

      if (controls) {
        controls.target.copy(center);
        controls.update();
      }
    }
  }, [modelPath, scene, camera, controls, rx, ry, rz]);

  useFrame((_, delta) => {
    if (groupRef.current && !isHoveredRef.current && !isDraggingRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => { isHoveredRef.current = true; }}
      onPointerOut={() => { isHoveredRef.current = false; }}
    >
      <Center>
        <primitive object={scene} rotation={[rx, ry, rz]} />
      </Center>
    </group>
  );
}

export default function ModelViewer({ modelPath, modelRotation }) {
  const isDraggingRef = useRef(false);

  useEffect(() => {
    isDraggingRef.current = false;
  }, [modelPath]);

  return (
    <div className="viewer-box">
      <Canvas camera={{ position: [0, 1.5, 4], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} />
        <Suspense
          fallback={
            <Html center>
              <div className="model-loading">Loading 3D model...</div>
            </Html>
          }
        >
          <StatueModel
            key={modelPath}
            modelPath={modelPath}
            modelRotation={modelRotation}
            isDraggingRef={isDraggingRef}
          />
        </Suspense>
        <OrbitControls
          key={modelPath}
          makeDefault
          enableDamping
          enablePan={false}
          onStart={() => { isDraggingRef.current = true; }}
          onEnd={() => { isDraggingRef.current = false; }}
          maxDistance={40}
        
        />
      </Canvas>
    </div>
  );
}