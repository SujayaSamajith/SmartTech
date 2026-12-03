import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, useGLTF } from "@react-three/drei";
import { Box3, Group, Vector3 } from "three";

type Vector3Tuple = [number, number, number];

type ProductModel = {
  name: string;
  url: string;
  size: number;
  position: Vector3Tuple;
  rotation: Vector3Tuple;
  floatAmount: number;
  floatSpeed: number;
  tiltAmount: number;
  spinSpeed: number;
  phase: number;
};

const productModels: ProductModel[] = [
  {
    name: "gaming laptop",
    url: `${import.meta.env.BASE_URL}models/gaming-laptop.glb`,
    size: 2.05,
    position: [-1.13, -0.02, -0.12],
    rotation: [-0.06, 0.34, -0.08],
    floatAmount: 0.09,
    floatSpeed: 0.82,
    tiltAmount: 0.035,
    spinSpeed: 0,
    phase: 0.2,
  },
  {
    name: "smartphone",
    url: `${import.meta.env.BASE_URL}models/smartphone.glb`,
    size: 1.18,
    position: [0.08, 0.04, 0.38],
    rotation: [0.04, -0.18, 0.09],
    floatAmount: 0.07,
    floatSpeed: 0.62,
    tiltAmount: 0.05,
    spinSpeed: 0.2,
    phase: 1.8,
  },
  {
    name: "wireless headphones",
    url: `${import.meta.env.BASE_URL}models/headphones.glb`,
    size: 1.68,
    position: [1.23, -0.03, -0.04],
    rotation: [-0.05, -0.42, 0.1],
    floatAmount: 0.1,
    floatSpeed: 1.05,
    tiltAmount: 0.095,
    spinSpeed: 0,
    phase: 3.1,
  },
];

function FloatingModel({
  model,
  position,
  size,
  reducedMotion,
}: {
  model: ProductModel;
  position: Vector3Tuple;
  size: number;
  reducedMotion: boolean;
}) {
  const { scene } = useGLTF(model.url);
  const groupRef = useRef<Group>(null);

  const normalizedModel = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const dimensions = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const largestSide = Math.max(dimensions.x, dimensions.y, dimensions.z, 0.001);
    const scale = size / largestSide;

    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    return clone;
  }, [scene, size]);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;

    const time = clock.elapsedTime * model.floatSpeed + model.phase;
    group.position.y = position[1] + Math.sin(time) * model.floatAmount;
    group.rotation.x = model.rotation[0] + Math.sin(time * 0.74) * model.tiltAmount;
    group.rotation.y = model.rotation[1] + time * model.spinSpeed;
    group.rotation.z = model.rotation[2] + Math.sin(time * 0.68 + 1) * model.tiltAmount * 0.75;
  });

  return (
    <group ref={groupRef} position={position} rotation={model.rotation}>
      <primitive object={normalizedModel} dispose={null} />
    </group>
  );
}

function FloatingElectronics() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const tabletQuery = window.matchMedia("(min-width: 640px) and (max-width: 1023px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreferences = () => {
      setIsMobile(mobileQuery.matches);
      setIsTablet(tabletQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    updatePreferences();
    mobileQuery.addEventListener("change", updatePreferences);
    tabletQuery.addEventListener("change", updatePreferences);
    motionQuery.addEventListener("change", updatePreferences);

    return () => {
      mobileQuery.removeEventListener("change", updatePreferences);
      tabletQuery.removeEventListener("change", updatePreferences);
      motionQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  const visibleModels = isMobile ? productModels.slice(0, 1) : productModels;
  const sizeMultiplier = isMobile ? 0.82 : isTablet ? 0.88 : 1;
  const positionMultiplier = isTablet ? 0.88 : 1;

  return (
    <div className="relative h-[150px] w-full overflow-visible sm:h-[180px] lg:h-[210px]" aria-hidden="true">
      <div className="pointer-events-none absolute inset-x-[14%] top-[18%] h-3/4 rounded-full bg-smarttech-sky/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[4%] left-[17%] h-5 w-[66%] rounded-full bg-[#07182E]/25 blur-xl" />

      <Canvas
        camera={{ position: [0, 0, 4.25], fov: 38 }}
        dpr={isMobile ? 1 : [1, 1.35]}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{ alpha: true, antialias: !isMobile, powerPreference: "low-power" }}
        fallback={<div className="absolute inset-0" />}
        onCreated={({ gl }) => gl.setClearColor("#000000", 0)}
      >
        <ambientLight intensity={1.25} />
        <directionalLight position={[2.5, 3, 4]} intensity={2.3} />
        <directionalLight position={[-3, 1.5, -2]} color="#60C1E5" intensity={1.8} />
        <pointLight position={[0, 1.1, 2]} color="#60C1E5" intensity={2.2} distance={5} />

        <Suspense fallback={null}>
          {visibleModels.map((model) => (
            <FloatingModel
              key={model.name}
              model={model}
              position={[
                model.position[0] * positionMultiplier,
                model.position[1],
                model.position[2],
              ]}
              size={model.size * sizeMultiplier}
              reducedMotion={reducedMotion}
            />
          ))}
          <ContactShadows
            position={[0, -1.08, -0.15]}
            opacity={0.2}
            scale={4.7}
            blur={2.5}
            far={2.6}
            resolution={256}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default FloatingElectronics;
