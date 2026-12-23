import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const NORMAL_COUNT = 320;
const OUTLIER_COUNT = 12;

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function AnomalyFieldModel() {
  const groupRef = useRef<THREE.Group>(null);
  const normalRef = useRef<THREE.InstancedMesh>(null);
  const outlierRef = useRef<THREE.InstancedMesh>(null);
  const planeRef = useRef<THREE.Mesh>(null);

  const { normals, outliers } = useMemo(() => {
    const rnd = seeded(909);
    const c1 = new THREE.Vector3(-1.35, -0.25, 0.2);
    const c2 = new THREE.Vector3(1.3, 0.35, -0.2);

    const nPts: THREE.Vector3[] = [];
    for (let i = 0; i < NORMAL_COUNT; i++) {
      const c = i % 2 === 0 ? c1 : c2;
      const theta = rnd() * Math.PI * 2;
      const phi = Math.acos(2 * rnd() - 1);
      const r = Math.cbrt(rnd()) * 1.15;
      nPts.push(
        new THREE.Vector3(
          c.x + r * Math.sin(phi) * Math.cos(theta),
          c.y + r * Math.sin(phi) * Math.sin(theta),
          c.z + r * Math.cos(phi)
        )
      );
    }

    const oPts: THREE.Vector3[] = [];
    for (let i = 0; i < OUTLIER_COUNT; i++) {
      oPts.push(
        new THREE.Vector3(
          (rnd() - 0.5) * 4.8,
          (rnd() - 0.5) * 3.0,
          (rnd() - 0.5) * 2.4
        )
      );
    }

    return { normals: nPts, outliers: oPts };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colorChampagne = useMemo(() => new THREE.Color('#C8A97E'), []);
  const colorGrey = useMemo(() => new THREE.Color('#BDBABA'), []);

  useEffect(() => {
    if (normalRef.current) {
      normals.forEach((p, i) => {
        dummy.position.copy(p);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        normalRef.current!.setMatrixAt(i, dummy.matrix);
        normalRef.current!.setColorAt(i, i % 2 === 0 ? colorChampagne : colorGrey);
      });
      normalRef.current.instanceMatrix.needsUpdate = true;
      if (normalRef.current.instanceColor) normalRef.current.instanceColor.needsUpdate = true;
    }

    if (outlierRef.current) {
      outliers.forEach((p, i) => {
        dummy.position.copy(p);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        outlierRef.current!.setMatrixAt(i, dummy.matrix);
      });
      outlierRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [normals, outliers, dummy, colorChampagne, colorGrey]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.08;
    }
    if (planeRef.current) {
      planeRef.current.position.x = Math.sin(t * 0.45) * 1.4;
    }
  });

  return (
    <>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI * 0.3}
        maxPolarAngle={Math.PI * 0.7}
      />
      <group ref={groupRef}>
        <instancedMesh ref={normalRef} args={[undefined, undefined, NORMAL_COUNT]}>
          <sphereGeometry args={[0.03, 6, 6]} />
          <meshBasicMaterial transparent opacity={0.7} />
        </instancedMesh>

        <instancedMesh ref={outlierRef} args={[undefined, undefined, OUTLIER_COUNT]}>
          <sphereGeometry args={[0.068, 10, 10]} />
          <meshBasicMaterial color="#8E1B3A" />
        </instancedMesh>

        {/* Translucent DBSCAN cluster hulls */}
        <mesh position={[-1.35, -0.25, 0.2]}>
          <sphereGeometry args={[1.25, 18, 14]} />
          <meshBasicMaterial color="#C8A97E" wireframe transparent opacity={0.14} />
        </mesh>
        <mesh position={[1.3, 0.35, -0.2]}>
          <sphereGeometry args={[1.18, 18, 14]} />
          <meshBasicMaterial color="#C8A97E" wireframe transparent opacity={0.14} />
        </mesh>

        {/* Isolation Forest split plane */}
        <mesh ref={planeRef} rotation={[0, 0.35, 0.2]}>
          <planeGeometry args={[0.02, 3.2]} />
          <meshBasicMaterial color="#8E1B3A" transparent opacity={0.38} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </>
  );
}
