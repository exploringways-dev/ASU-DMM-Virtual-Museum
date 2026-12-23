import { Suspense, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Center, Html } from '@react-three/drei';

// loads, centers, auto rotates, and frames the 3d statue model
function StatueModel({ modelPath, modelRotation = [0, 0, 0], isDraggingRef }) {
  const { scene } = useGLTF(modelPath); // load the 3D scene from the model
  const { camera, controls } = useThree(); // access the three.js camera and orbitcontrols instance from React Three 
  const groupRef = useRef(); // reference for the model group so we can rotate it directly without re-rendering
  const isHoveredRef = useRef(false); // tracks whether the cursor is hovering over the statue (pauses auto-spin while inspecting)
  const [rx, ry, rz] = modelRotation; // destructure rotation values so useEffect dependencies stay primitive numbers

  // auto calculate the model's bounding box and positions the camera to fit it on screen
  useEffect(() => { 
    if (!groupRef.current) return;

    // ensures world transforms are up to date before measuring the bounding box
    groupRef.current.updateMatrixWorld(true); 
    const box = new THREE.Box3().setFromObject(groupRef.current);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // compute the required camera distance both vertically & horizontally so the whole statue fits
    const fov = THREE.MathUtils.degToRad(camera.fov);
    const fitHeightDist = size.y / (2 * Math.tan(fov / 2));
    const fitWidthDist = size.x / (2 * Math.tan(fov / 2) * (camera.aspect || 1));
    const distance = Math.max(fitHeightDist, fitWidthDist) * 1.3 + size.z / 2;

    if (distance > 0 && Number.isFinite(distance)) {
      // scale clipping planes dynamically so giant or tiny models never get cut off
      camera.near = distance / 100;
      camera.far = distance * 100;
      camera.position.set(center.x, center.y + size.y * 0.1, center.z + distance);
      camera.updateProjectionMatrix();

      // points orbitcontrols directly at the center of the statue
      if (controls) {
        controls.target.copy(center);
        controls.update();
      }
    }
  }, [modelPath, scene, camera, controls, rx, ry, rz]);

  // runs every animation frame (slowly spins the statue unless the user is hovering or dragging)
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
      {/* shifts the model so its center sits at the local origin */}
      <Center>
        <primitive object={scene} rotation={[rx, ry, rz]} />
      </Center>
    </group>
  );
}

// the main 3D viewer wrapper rendered inside StatuePage
export default function ModelViewer({ modelPath, modelRotation }) {
  // tracks whether the user is actively dragging inside the canvas
  const isDraggingRef = useRef(false);

// resets drag state if the user switches statues mid-interaction
  useEffect(() => {
    isDraggingRef.current = false;
  }, [modelPath]);

  return (
    <div className="viewer-box">
      <Canvas camera={{ position: [0, 1.5, 4], fov: 45 }}>
        
        <ambientLight intensity={0.7} /> {/* lighting */}
        <directionalLight position={[5, 10, 5]} intensity={1.2} /> {/* lighting */}

        {/* waits while useGLTF loads the .glb file */}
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

        {/* mouse settings (zooming,etc..) */}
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