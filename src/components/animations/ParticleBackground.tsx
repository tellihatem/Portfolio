"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";

const PARTICLE_COUNT = 800;
const CONNECTION_DISTANCE = 1.5;
const MOUSE_INFLUENCE = 3;

function Particles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const mouse3D = useRef(new THREE.Vector3(0, 0, 0));
  const { theme } = useTheme();
  const { viewport, camera } = useThree();

  const particles = useMemo(() => {
    const positions: THREE.Vector3[] = [];
    const velocities: THREE.Vector3[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 10
        )
      );
      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.005
        )
      );
    }
    return { positions, velocities };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const linePositions = useMemo(
    () => new Float32Array(PARTICLE_COUNT * PARTICLE_COUNT * 6),
    []
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    if (!meshRef.current || !linesRef.current) return;

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouseRef.current, camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    raycaster.ray.intersectPlane(plane, mouse3D.current);

    let lineIndex = 0;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const pos = particles.positions[i];
      const vel = particles.velocities[i];

      pos.add(vel);

      if (Math.abs(pos.x) > 10) vel.x *= -1;
      if (Math.abs(pos.y) > 10) vel.y *= -1;
      if (Math.abs(pos.z) > 5) vel.z *= -1;

      const dx = mouse3D.current.x - pos.x;
      const dy = mouse3D.current.y - pos.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_INFLUENCE) {
        const force = (MOUSE_INFLUENCE - dist) / MOUSE_INFLUENCE;
        pos.x += dx * force * 0.02;
        pos.y += dy * force * 0.02;
      }

      dummy.position.copy(pos);
      const scale = 0.02 + (dist < MOUSE_INFLUENCE ? (MOUSE_INFLUENCE - dist) / MOUSE_INFLUENCE * 0.03 : 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);

      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        const other = particles.positions[j];
        const d = pos.distanceTo(other);
        if (d < CONNECTION_DISTANCE) {
          linePositions[lineIndex * 6] = pos.x;
          linePositions[lineIndex * 6 + 1] = pos.y;
          linePositions[lineIndex * 6 + 2] = pos.z;
          linePositions[lineIndex * 6 + 3] = other.x;
          linePositions[lineIndex * 6 + 4] = other.y;
          linePositions[lineIndex * 6 + 5] = other.z;
          lineIndex++;
          if (lineIndex >= PARTICLE_COUNT * 10) break;
        }
      }
    }

    meshRef.current.instanceMatrix.needsUpdate = true;

    const lineGeom = linesRef.current.geometry;
    const attr = lineGeom.getAttribute("position") as THREE.BufferAttribute;
    attr.set(linePositions.subarray(0, lineIndex * 6));
    attr.needsUpdate = true;
    lineGeom.setDrawRange(0, lineIndex * 2);
  });

  const isDark = theme === "dark";
  const particleColor = isDark ? "#60a5fa" : "#3b82f6";
  const lineColor = isDark ? "rgba(96, 165, 250, 0.1)" : "rgba(59, 130, 246, 0.12)";

  return (
    <>
      <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color={particleColor} transparent opacity={0.8} />
      </instancedMesh>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            count={PARTICLE_COUNT * PARTICLE_COUNT}
          />
        </bufferGeometry>
        <lineBasicMaterial color={particleColor} transparent opacity={0.15} />
      </lineSegments>
    </>
  );
}

export default function ParticleBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
