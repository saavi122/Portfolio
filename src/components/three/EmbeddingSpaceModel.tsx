import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const POINT_COUNT = 800;

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function EmbeddingSpaceModel() {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const raysRef = useRef<THREE.LineSegments>(null);

  const { points, queryPoint, neighborIndices } = useMemo(() => {
    const rnd = seeded(42);
    const centers = [
      new THREE.Vector3(-1.8, 0.9, -0.6),
      new THREE.Vector3(1.7, 0.8, 0.4),
      new THREE.Vector3(-1.2, -1.0, 0.9),
      new THREE.Vector3(1.4, -0.9, -0.8),
      new THREE.Vector3(0.0, 0.2, 0.1),
    ];

    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < POINT_COUNT; i++) {
      const c = centers[i % centers.length];
      pts.push(
        new THREE.Vector3(
          c.x + (rnd() - 0.5) * 1.9,
          c.y + (rnd() - 0.5) * 1.6,
          c.z + (rnd() - 0.5) * 1.6
        )
      );
    }

    const q = new THREE.Vector3(0.15, 0.12, 0.08);
    const sorted = pts
      .map((p, idx) => ({ idx, d: p.distanceTo(q) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 8)
      .map((item) => item.idx);

    return { points: pts, queryPoint: q, neighborIndices: sorted };
  }, []);

  const rayPositions = useMemo(() => {
    const arr = new Float32Array(neighborIndices.length * 6);
    neighborIndices.forEach((idx, i) => {
      const p = points[idx];
      arr[i * 6] = queryPoint.x;
      arr[i * 6 + 1] = queryPoint.y;
      arr[i * 6 + 2] = queryPoint.z;
      arr[i * 6 + 3] = p.x;
      arr[i * 6 + 4] = p.y;
      arr[i * 6 + 5] = p.z;
    });
    return arr;
  }, [neighborIndices, points, queryPoint]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colorChampagne = useMemo(() => new THREE.Color('#C8A97E'), []);
  const colorGrey = useMemo(() => new THREE.Color('#BDBABA'), []);
  const colorCrimson = useMemo(() => new THREE.Color('#8E1B3A'), []);

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    const neighborSet = new Set(neighborIndices);
    points.forEach((p, i) => {
      dummy.position.copy(p);
      dummy.scale.setScalar(neighborSet.has(i) ? 1.85 : 0.9);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(
        i,
        neighborSet.has(i) ? colorCrimson : i % 3 === 0 ? colorChampagne : colorGrey
      );
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [points, neighborIndices, dummy, colorChampagne, colorGrey, colorCrimson]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.08;
    }
    // Subtle rerank pulse on neighbor scale
    const mesh = instancedRef.current;
    if (mesh) {
      const activeRank = Math.floor((t * 1.4) % neighborIndices.length);
      neighborIndices.forEach((idx, rank) => {
        dummy.position.copy(points[idx]);
        dummy.scale.setScalar(rank === activeRank ? 2.6 : 1.7);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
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
        <instancedMesh ref={instancedRef} args={[undefined, undefined, POINT_COUNT]}>
          <sphereGeometry args={[0.025, 6, 6]} />
          <meshBasicMaterial transparent opacity={0.78} />
        </instancedMesh>

        {/* Query Node */}
        <mesh position={queryPoint}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshBasicMaterial color="#8E1B3A" />
        </mesh>

        {/* Retrieval Rays */}
        <lineSegments ref={raysRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[rayPositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#8E1B3A" transparent opacity={0.72} />
        </lineSegments>
      </group>
    </>
  );
}
