import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Environment, useGLTF } from '@react-three/drei';
import { Color } from 'three';
import { SkeletonUtils } from 'three-stdlib';

const MASCOT_MODEL_PATH = '/model/horse-mascot.glb';
const MODEL_ROTATION = [0.04, 0.62, -0.03];
const MODEL_POSITION = [0.02, 0.03, 0.14];
const MODEL_SCALE = 0.9;
const BASE_ROTATION = { x: MODEL_ROTATION[0], y: MODEL_ROTATION[1], z: MODEL_ROTATION[2] };
const WARM_IVORY = new Color('#d8c8aa');
const MOUTH_MORPH_NAMES = ['mouth_open', 'mouthOpen', 'Mouth_Open', 'MouthOpen'];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function damp(current, target, factor) {
  return current + (target - current) * factor;
}

function MascotModel({ awake, speaking, popping, pointer }) {
  const groupRef = useRef(null);
  const mouthMorphsRef = useRef([]);
  const { scene } = useGLTF(MASCOT_MODEL_PATH);
  const clonedScene = useMemo(() => {
    const clone = SkeletonUtils.clone(scene);
    const mouthMorphs = [];

    clone.traverse((object) => {
      if (!object.isMesh || !object.material) return;

      if (object.morphTargetDictionary && object.morphTargetInfluences) {
        const morphIndex = MOUTH_MORPH_NAMES
          .map((name) => object.morphTargetDictionary[name])
          .find((index) => Number.isInteger(index));

        if (Number.isInteger(morphIndex)) {
          mouthMorphs.push({ influences: object.morphTargetInfluences, index: morphIndex });
        }
      }

      const materials = Array.isArray(object.material) ? object.material : [object.material];
      const adjustedMaterials = materials.map((material) => {
        const adjusted = material.clone();
        const label = `${object.name || ''} ${material.name || ''}`.toLowerCase();

        if (adjusted.emissive) adjusted.emissive.set(0x000000);
        if ('emissiveIntensity' in adjusted) adjusted.emissiveIntensity = 0;

        if (label.includes('tooth') || label.includes('teeth') || label.includes('dent')) {
          adjusted.color?.lerp(WARM_IVORY, 0.86);
          adjusted.roughness = Math.max(adjusted.roughness ?? 0.5, 0.84);
          adjusted.metalness = 0;
          if ('envMapIntensity' in adjusted) adjusted.envMapIntensity = Math.min(adjusted.envMapIntensity ?? 1, 0.28);
        }

        adjusted.needsUpdate = true;
        return adjusted;
      });

      object.material = Array.isArray(object.material) ? adjustedMaterials : adjustedMaterials[0];
    });

    mouthMorphsRef.current = mouthMorphs;
    return clone;
  }, [scene]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const elapsed = clock.getElapsedTime();
    const hoverLift = awake ? 1 : 0;
    const talkPulse = speaking ? Math.sin(elapsed * 8.8) * 0.064 : 0;
    const popPulse = popping ? Math.sin(elapsed * 16) * 0.096 : 0;
    const bounce = Math.sin(elapsed * (speaking ? 6 : 1.8)) * (speaking ? 0.105 : 0.045);

    const targetRotationX = BASE_ROTATION.x + clamp(-pointer.y * 0.11 + (speaking ? Math.sin(elapsed * 6.8) * 0.052 : 0), -0.14, 0.16);
    const targetRotationY = BASE_ROTATION.y + clamp(pointer.x * 0.17 + Math.sin(elapsed * 1.1) * 0.026, -0.19, 0.22);
    groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotationX, 0.07);
    groupRef.current.rotation.y = damp(groupRef.current.rotation.y, targetRotationY, 0.07);
    groupRef.current.rotation.z = damp(groupRef.current.rotation.z, BASE_ROTATION.z + (speaking ? Math.sin(elapsed * 7.4) * 0.03 : 0), 0.08);

    groupRef.current.position.x = damp(groupRef.current.position.x, MODEL_POSITION[0] + pointer.x * 0.055, 0.08);
    groupRef.current.position.y = damp(groupRef.current.position.y, MODEL_POSITION[1] + bounce, 0.08);
    groupRef.current.position.z = damp(groupRef.current.position.z, MODEL_POSITION[2] + hoverLift * 0.62 + (speaking ? 0.14 : 0), 0.1);
    groupRef.current.scale.setScalar(damp(groupRef.current.scale.x, MODEL_SCALE + talkPulse + popPulse, 0.12));

    const mouthOpen = speaking ? clamp((Math.sin(elapsed * 11) + 1) * 0.28, 0, 0.56) : 0;
    mouthMorphsRef.current.forEach(({ influences, index }) => {
      influences[index] = damp(influences[index] || 0, mouthOpen, 0.22);
    });
  });

  return (
    <group ref={groupRef} rotation={MODEL_ROTATION} position={MODEL_POSITION} scale={MODEL_SCALE}>
      <Center>
        <primitive object={clonedScene} />
      </Center>
    </group>
  );
}

export default function AwakenMascot3D({ awake = false, speaking = false, popping = false, pointer = { x: 0, y: 0 } }) {
  return (
    <div
      className={`awaken-mascot-3d${awake ? ' is-awake' : ''}`}
      style={awake ? { opacity: 1, transform: 'translateY(-12px) scale(0.96)' } : undefined}
      aria-hidden="true"
    >
      <Canvas camera={{ position: [0, 0.34, 5.15], fov: 32 }} dpr={[1, 2]}>
        <ambientLight intensity={0.48} />
        <directionalLight position={[1.8, 3.1, 4]} intensity={0.98} color="#f4dfbd" />
        <directionalLight position={[-3.2, 1.4, 2.3]} intensity={0.34} color="#49f2df" />
        <pointLight position={[0.1, 1.5, 2.4]} intensity={0.14} color="#e7ba78" />
        <Suspense fallback={null}>
          <MascotModel awake={awake} speaking={speaking} popping={popping} pointer={pointer} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MASCOT_MODEL_PATH);
