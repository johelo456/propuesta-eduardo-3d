import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export interface PotVisualConfig {
  potColor: string;
  accentGlow: string;
  scaleFactor: number;
  detachedCoasters: boolean;
  reducedMotion: boolean;
}

/** Build a sculpted Monstera leaf geometry with characteristic side fenestrations */
function createMonsteraLeafGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  // Start at stem base (0, 0), draw right half up to tip (0, 1.02) with crisp cutouts
  s.moveTo(0, 0.02);
  s.bezierCurveTo(0.18, -0.02, 0.34, 0.08, 0.41, 0.22);
  // First lower notch
  s.lineTo(0.24, 0.27);
  s.lineTo(0.45, 0.34);
  s.bezierCurveTo(0.49, 0.44, 0.48, 0.52, 0.45, 0.57);
  // Second mid notch
  s.lineTo(0.23, 0.58);
  s.lineTo(0.42, 0.67);
  s.bezierCurveTo(0.39, 0.77, 0.34, 0.83, 0.29, 0.87);
  // Upper subtle notch
  s.lineTo(0.16, 0.85);
  s.lineTo(0.24, 0.93);
  s.bezierCurveTo(0.14, 1.01, 0.05, 1.05, 0, 1.07);

  // Mirror left half back down to stem base
  s.bezierCurveTo(-0.05, 1.05, -0.14, 1.01, -0.24, 0.93);
  s.lineTo(-0.16, 0.85);
  s.bezierCurveTo(-0.34, 0.83, -0.39, 0.77, -0.42, 0.67);
  s.lineTo(-0.23, 0.58);
  s.bezierCurveTo(-0.48, 0.52, -0.49, 0.44, -0.45, 0.34);
  s.lineTo(-0.24, 0.27);
  s.bezierCurveTo(-0.34, 0.08, -0.18, -0.02, 0, 0.02);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.042,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.014,
    bevelThickness: 0.012,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

/** Build a sculpted 3D-printed pot profile via LatheGeometry */
function createPotBodyGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.51, 0.05),
    new THREE.Vector2(0.62, 0.28),
    new THREE.Vector2(0.66, 0.58),
    new THREE.Vector2(0.63, 0.84),
    new THREE.Vector2(0.59, 0.93),
    new THREE.Vector2(0.63, 0.98),
    new THREE.Vector2(0.58, 1.02),
    new THREE.Vector2(0.51, 0.98),
    new THREE.Vector2(0.49, 0.82),
    new THREE.Vector2(0.0, 0.82),
  ];
  return new THREE.LatheGeometry(pts, 48);
}

interface LeafSpec {
  id: number;
  angle: number;
  attachedPos: [number, number, number];
  attachedRot: [number, number, number];
  detachedPos: [number, number, number];
  detachedRot: [number, number, number];
  scale: number;
  stemHeight: number;
  stemSpread: number;
}

const LEAF_SPECS: LeafSpec[] = [
  {
    id: 0,
    angle: 0.25,
    attachedPos: [0.58, 1.18, 0.34],
    attachedRot: [0.55, 0.48, -0.52],
    detachedPos: [1.05, 0.02, 0.56],
    detachedRot: [-Math.PI / 2.6, 0.28, -0.15],
    scale: 0.82,
    stemHeight: 0.96,
    stemSpread: 0.34,
  },
  {
    id: 1,
    angle: 1.85,
    attachedPos: [-0.6, 1.24, 0.3],
    attachedRot: [0.48, -0.55, 0.56],
    detachedPos: [-1.05, 0.04, 0.52],
    detachedRot: [-Math.PI / 2.6, -0.32, 0.16],
    scale: 0.84,
    stemHeight: 1.04,
    stemSpread: 0.38,
  },
  {
    id: 2,
    angle: 3.3,
    attachedPos: [-0.42, 1.42, -0.44],
    attachedRot: [-0.46, -2.4, 0.35],
    detachedPos: [-0.78, 0.38, -0.78],
    detachedRot: [-Math.PI / 2.8, 1.0, 0.1],
    scale: 0.8,
    stemHeight: 1.16,
    stemSpread: 0.32,
  },
  {
    id: 3,
    angle: 4.8,
    attachedPos: [0.46, 1.38, -0.4],
    attachedRot: [-0.48, 2.35, -0.38],
    detachedPos: [0.82, 0.34, -0.72],
    detachedRot: [-Math.PI / 2.8, -0.95, -0.1],
    scale: 0.78,
    stemHeight: 1.1,
    stemSpread: 0.32,
  },
  {
    id: 4,
    angle: 0.95,
    attachedPos: [0.02, 1.68, 0.05],
    attachedRot: [0.24, 0.1, -0.04],
    detachedPos: [0.02, 1.6, 0.04],
    detachedRot: [0.24, 0.1, -0.04],
    scale: 0.88,
    stemHeight: 1.38,
    stemSpread: 0.06,
  },
];

function EnergyMotes({ color, reducedMotion }: { color: string; reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, positions } = useMemo(() => {
    const count = 48;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.2 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const y = -0.9 + Math.random() * 2.8;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return { geometry: g, positions: pos };
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.12;
  });

  void positions;

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color={color}
        size={0.045}
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function MonsteraSculpture({
  potColor,
  accentGlow,
  scaleFactor,
  detachedCoasters,
  reducedMotion,
}: PotVisualConfig) {
  const groupRef = useRef<THREE.Group>(null);
  const potMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ribMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const leafRefs = useRef<(THREE.Group | null)[]>([]);
  const targetColor = useMemo(() => new THREE.Color(potColor), [potColor]);
  const ribTargetColor = useMemo(
    () => new THREE.Color(potColor).offsetHSL(0, 0.04, 0.06),
    [potColor]
  );

  const potGeo = useMemo(() => createPotBodyGeometry(), []);
  const leafGeo = useMemo(() => createMonsteraLeafGeometry(), []);

  // Build curved 3D stems for each leaf
  const stemGeos = useMemo(() => {
    return LEAF_SPECS.map((spec) => {
      const endX = spec.attachedPos[0] * 0.82;
      const endY = spec.attachedPos[1] - 0.08;
      const endZ = spec.attachedPos[2] * 0.82;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.25, 0),
        new THREE.Vector3(endX * 0.35, endY * 0.62, endZ * 0.35),
        new THREE.Vector3(endX, endY, endZ),
      ]);
      return new THREE.TubeGeometry(curve, 18, 0.026, 8, false);
    });
  }, []);

  // 26 architectural 3D-printed flute ribs around the planter
  const ribAngles = useMemo(
    () => Array.from({ length: 26 }, (_, i) => (i / 26) * Math.PI * 2),
    []
  );

  useEffect(() => {
    return () => {
      potGeo.dispose();
      leafGeo.dispose();
      stemGeos.forEach((g) => g.dispose());
    };
  }, [potGeo, leafGeo, stemGeos]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (groupRef.current) {
      if (!reducedMotion) {
        groupRef.current.rotation.y += dt * 0.55;
        groupRef.current.position.y =
          -0.68 + Math.sin(state.clock.elapsedTime * 1.4) * 0.04;
      }
      const nextScale = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        scaleFactor,
        dt * 7
      );
      groupRef.current.scale.setScalar(nextScale);
    }

    if (potMatRef.current) {
      potMatRef.current.color.lerp(targetColor, dt * 6);
    }
    if (ribMatRef.current) {
      ribMatRef.current.color.lerp(ribTargetColor, dt * 6);
    }

    // Smoothly animate leaves between attached planter mode and detached coaster mode
    LEAF_SPECS.forEach((spec, idx) => {
      const node = leafRefs.current[idx];
      if (!node) return;
      const goalPos = detachedCoasters ? spec.detachedPos : spec.attachedPos;
      const goalRot = detachedCoasters ? spec.detachedRot : spec.attachedRot;
      node.position.x = THREE.MathUtils.lerp(node.position.x, goalPos[0], dt * 5.2);
      node.position.y = THREE.MathUtils.lerp(node.position.y, goalPos[1], dt * 5.2);
      node.position.z = THREE.MathUtils.lerp(node.position.z, goalPos[2], dt * 5.2);
      node.rotation.x = THREE.MathUtils.lerp(node.rotation.x, goalRot[0], dt * 5.2);
      node.rotation.y = THREE.MathUtils.lerp(node.rotation.y, goalRot[1], dt * 5.2);
      node.rotation.z = THREE.MathUtils.lerp(node.rotation.z, goalRot[2], dt * 5.2);
    });
  });

  return (
    <>
      <EnergyMotes color={accentGlow} reducedMotion={reducedMotion} />

      <group ref={groupRef} position={[0, -0.68, 0]} scale={scaleFactor}>
        {/* Ribbed 3D-printed planter body */}
        <mesh geometry={potGeo} castShadow receiveShadow>
          <meshStandardMaterial
            ref={potMatRef}
            color={potColor}
            roughness={0.34}
            metalness={0.14}
          />
        </mesh>

        {/* Architectural vertical PLA flutes catching glossy highlights */}
        {ribAngles.map((theta, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(theta) * 0.625, 0.49, Math.sin(theta) * 0.625]}
            rotation={[0, -theta, 0]}
            castShadow
          >
            <capsuleGeometry args={[0.026, 0.72, 6, 10]} />
            <meshStandardMaterial
              ref={idx === 0 ? ribMatRef : undefined}
              color={potColor}
              roughness={0.28}
              metalness={0.18}
            />
          </mesh>
        ))}

        {/* Dark textured soil/core plate inside the pot */}
        <mesh position={[0, 0.84, 0]} receiveShadow>
          <cylinderGeometry args={[0.5, 0.48, 0.08, 32]} />
          <meshStandardMaterial color="#1d1826" roughness={0.88} metalness={0.05} />
        </mesh>

        {/* Subtle luminous base ring echoing 3D print bed */}
        <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.48, 0.56, 48]} />
          <meshBasicMaterial color={accentGlow} transparent opacity={0.42} />
        </mesh>

        {/* 3D-printed arched stems */}
        {stemGeos.map((geo, idx) => (
          <mesh key={idx} geometry={geo} castShadow>
            <meshStandardMaterial color="#175942" roughness={0.42} metalness={0.08} />
          </mesh>
        ))}

        {/* Detachable Monstera coaster leaves with raised cream/mint veins */}
        {LEAF_SPECS.map((spec, idx) => (
          <group
            key={spec.id}
            ref={(el) => {
              leafRefs.current[idx] = el;
            }}
            position={spec.attachedPos}
            rotation={spec.attachedRot}
            scale={spec.scale}
          >
            <mesh geometry={leafGeo} castShadow receiveShadow>
              <meshStandardMaterial
                color="#1f7a57"
                roughness={0.32}
                metalness={0.08}
              />
            </mesh>
            {/* Central 3D-printed accent vein */}
            <mesh position={[0, -0.02, 0.032]}>
              <boxGeometry args={[0.026, 0.84, 0.016]} />
              <meshStandardMaterial color="#d1fae5" roughness={0.4} />
            </mesh>
            {/* Diagonal side veins */}
            {[-0.22, 0.04, 0.28].map((vy, vIdx) => (
              <group key={vIdx} position={[0, vy, 0.031]}>
                <mesh position={[0.14, 0.06, 0]} rotation={[0, 0, -0.48]}>
                  <boxGeometry args={[0.26, 0.018, 0.014]} />
                  <meshStandardMaterial color="#d1fae5" roughness={0.4} />
                </mesh>
                <mesh position={[-0.14, 0.06, 0]} rotation={[0, 0, 0.48]}>
                  <boxGeometry args={[0.26, 0.018, 0.014]} />
                  <meshStandardMaterial color="#d1fae5" roughness={0.4} />
                </mesh>
              </group>
            ))}
          </group>
        ))}
      </group>
    </>
  );
}

export function MonsteraPot3D(props: PotVisualConfig) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows="percentage"
      camera={{ position: [0, 1.12, 4.6], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
    >
      <ambientLight intensity={0.62} />
      <directionalLight
        position={[3.2, 5.2, 3.8]}
        intensity={2.1}
        color="#ffffff"
        castShadow
      />
      <pointLight position={[-2.6, 1.8, -1.8]} intensity={1.7} color={props.accentGlow} />
      <pointLight position={[2.4, -0.5, 2.2]} intensity={0.9} color="#93c5fd" />

      <MonsteraSculpture {...props} />

      <ContactShadows
        position={[0, -1.05, 0]}
        opacity={0.5}
        scale={4.8}
        blur={2.2}
        far={2.6}
      />
      <Environment preset="studio" environmentIntensity={0.45} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.95}
        enableDamping
        dampingFactor={0.07}
      />
    </Canvas>
  );
}
