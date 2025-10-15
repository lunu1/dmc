"use client"
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, AccumulativeShadows, RandomizedLight, Environment, Sky, Float } from "@react-three/drei";
import { EffectComposer, Bloom, SSAO, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

// -------- Parallax wrapper (mouse-based movement) --------
function ParallaxGroup({ strength = 0.2, children }) {
  const ref = useRef();
  useFrame(({ mouse }) => {
    if (!ref.current) return;
    // Lerp group position slightly toward mouse for subtle parallax
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, mouse.x * strength, 0.05);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, mouse.y * strength, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

// --------- Simple geometric temple model ---------
function Temple({ color = "#ffffff" }) {
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.05 }),
    [color]
  );

  return (
    <group>
      {/* Plinth / Steps */}
      <mesh position={[0, 0.02, 0]} material={mat} receiveShadow castShadow>
        <boxGeometry args={[5.2, 0.04, 5.2]} />
      </mesh>
      <mesh position={[0, 0.08, 0]} material={mat} receiveShadow castShadow>
        <boxGeometry args={[4.8, 0.04, 4.8]} />
      </mesh>
      <mesh position={[0, 0.14, 0]} material={mat} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.04, 4.4]} />
      </mesh>

      {/* Entrance block */}
      <mesh position={[0, 0.5, 2.4]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.2, 0.6]} />
      </mesh>
      <mesh position={[0, 0.3, 2.1]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.4, 0.6]} />
      </mesh>
      {/* Door */}
      <mesh position={[0, 0.35, 2.0]} castShadow>
        <boxGeometry args={[1.2, 0.8, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" roughness={1} metalness={0} />
      </mesh>

      {/* Side pillars */}
      <mesh position={[2.4, 0.8, 1.6]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[0.4, 1.6, 0.8]} />
      </mesh>
      <mesh position={[-2.4, 0.8, 1.6]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[0.4, 1.6, 0.8]} />
      </mesh>

      {/* Central pyramid */}
      <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
        <coneGeometry args={[2.2, 2.8, 4]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.05} />
      </mesh>

      {/* Flanking lower pyramids */}
      <mesh position={[1.9, 1.2, -0.2]} castShadow receiveShadow rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.2, 1.6, 4]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
      </mesh>
      <mesh position={[-1.9, 1.2, -0.2]} castShadow receiveShadow rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.2, 1.6, 4]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
      </mesh>

      {/* Surrounding abstract mountains (faceted) */}
      {new Array(10).fill(0).map((_, i) => {
        const x = -8 + i * 1.8;
        const z = -2 - Math.abs(i - 5) * 0.6;
        const h = 1.0 + Math.abs(5 - i) * 0.25 + (i % 2 ? 0.4 : 0);
        return (
          <mesh key={i} position={[x, h / 2, z]} castShadow receiveShadow rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[0.9 + (i % 3) * 0.2, h, 4]} />
            <meshStandardMaterial color={color} roughness={0.7} metalness={0.03} flatShading />
          </mesh>
        );
      })}
      {new Array(10).fill(0).map((_, i) => {
        const x = -8 + i * 1.8;
        const z = 2 + Math.abs(i - 5) * 0.6;
        const h = 1.2 + Math.abs(5 - i) * 0.28 + (i % 2 ? 0.4 : 0);
        return (
          <mesh key={`b-${i}`} position={[x, h / 2, z]} castShadow receiveShadow rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[0.9 + (i % 3) * 0.2, h, 4]} />
            <meshStandardMaterial color={color} roughness={0.75} metalness={0.02} flatShading />
          </mesh>
        );
      })}
    </group>
  );
}

// --------- Lights & Shadows ---------
function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      {/* Key sun light */}
      <directionalLight
        castShadow
        position={[6, 6, 4]}
        intensity={1.2}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0003}
      />
      {/* Fill */}
      <directionalLight position={[-4, 3, -2]} intensity={0.4} />
    </>
  );
}

// --------- Ground plane ---------
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial color="#f1f1f1" roughness={1} />
    </mesh>
  );
}

export default function PyramidTempleScene() {
  return (
    <div className="w-screen h-screen">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [6, 3.5, 8], fov: 42 }}
        gl={{ antialias: true }}
      >
        {/* Background + fog for soft white desert */}
        <color attach="background" args={["#fafafa"]} />
        <fog attach="fog" args={["#fafafa", 10, 60]} />

        {/* Soft procedural sky */}
        <Sky
          sunPosition={[5, 1, 3]}
          inclination={0.47}
          azimuth={0.18}
          mieCoefficient={0.005}
          turbidity={5}
          mieDirectionalG={0.9}
          rayleigh={2.5}
        />

        <Lights />

        {/* Accumulative soft shadows under the temple */}
        <AccumulativeShadows temporal frames={80} alphaTest={0.8} scale={30} position={[0, 0.01, 0]}>
          <RandomizedLight amount={8} radius={6} ambient={0.2} intensity={1} position={[6, 8, 4]} bias={0.001} />
        </AccumulativeShadows>

        <ParallaxGroup strength={0.4}>
          <Float rotationIntensity={0.1} floatIntensity={0.2} speed={0.2}>
            <Temple />
          </Float>
        </ParallaxGroup>

        <Ground />

        {/* Post-processing: SSAO + Bloom for soft highlights */}
        <EffectComposer>
          <SSAO samples={16} radius={0.25} intensity={30} luminanceInfluence={0.5} color="black" />
          <Bloom mipmapBlur intensity={0.6} luminanceThreshold={0.85} luminanceSmoothing={0.2} />
          <Vignette eskil={false} offset={0.1} darkness={0.25} />
        </EffectComposer>

        <Environment preset="studio" />
        <OrbitControls enablePan enableZoom enableRotate maxDistance={25} minDistance={5} />
      </Canvas>
    </div>
  );
}
