import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { ErrorInfo, KeyboardEvent, ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import { ChevronLeft, ChevronRight, LoaderCircle } from "lucide-react";
import {
  Box3,
  Group,
  MathUtils,
  Texture,
  Vector3,
} from "three";
import type { Material, Object3D, PerspectiveCamera } from "three";

type SlideDirection = "next" | "previous";

type FeaturedProduct = {
  name: string;
  description: string;
  modelUrl: string;
};

const featuredProducts: FeaturedProduct[] = [
  {
    name: "Gaming Laptop",
    description: "Power through demanding games, study sessions, and creative work.",
    modelUrl: `${import.meta.env.BASE_URL}models/gaming-laptop.glb`,
  },
  {
    name: "Smartphone",
    description: "A capable everyday companion for photos, calls, and apps.",
    modelUrl: `${import.meta.env.BASE_URL}models/smartphone.glb`,
  },
  {
    name: "Wireless Headphones",
    description: "Wireless comfort and immersive sound for work and play.",
    modelUrl: `${import.meta.env.BASE_URL}models/headphones.glb`,
  },
  {
    name: "Digital Camera",
    description: "Capture the moments and ideas you want to keep.",
    modelUrl: `${import.meta.env.BASE_URL}models/camera.glb`,
  },
  {
    name: "Monitor",
    description: "Create a clearer, more spacious view for your setup.",
    modelUrl: `${import.meta.env.BASE_URL}models/monitor.glb`,
  },
];

const pendingAssetDisposals = new Map<string, number>();

function disposeSceneResources(scene: Object3D) {
  scene.traverse((object) => {
    const mesh = object as Object3D & {
      geometry?: { dispose: () => void };
      material?: Material | Material[];
    };

    mesh.geometry?.dispose();

    const materials = mesh.material
      ? Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material]
      : [];

    materials.forEach((material) => {
      Object.values(material as Material & Record<string, unknown>).forEach(
        (value) => {
          if (value instanceof Texture) value.dispose();
        },
      );
      material.dispose();
    });
  });
}

function ModelLoadingIndicator() {
  return (
    <Html center>
      <div className="flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-sm font-medium text-smarttech-navy shadow-sm backdrop-blur-sm">
        <LoaderCircle size={17} className="animate-spin text-smarttech-blue" />
        Loading 3D model
      </div>
    </Html>
  );
}

function ModelLoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <Html center>
      <div
        className="rounded-xl border border-white/75 bg-white/70 px-5 py-4 text-center text-sm text-smarttech-navy shadow-sm backdrop-blur-sm"
        role="alert"
      >
        <p className="font-semibold">This 3D model could not be loaded.</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 font-semibold text-smarttech-blue underline underline-offset-2"
        >
          Try again
        </button>
      </div>
    </Html>
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; onRetry: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("3D product model failed to load", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) return <ModelLoadError onRetry={this.props.onRetry} />;
    return this.props.children;
  }
}

function GLBProduct({
  url,
  direction,
  reducedMotion,
}: {
  url: string;
  direction: SlideDirection;
  reducedMotion: boolean;
}) {
  const { scene } = useGLTF(url);
  const modelRef = useRef<Group>(null);
  const camera = useThree((state) => state.camera);

  const { normalizedModel, fitHalfHeight, fitHalfWidth, fitHalfDepth } = useMemo(() => {
    const root = new Group();
    const model = scene.clone(true);
    root.add(model);

    const bounds = new Box3().setFromObject(model);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const largestSide = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 2.9 / largestSide;
    const horizontalSpan = Math.hypot(size.x, size.z) * scale;
    const verticalSpan = size.y * scale;
    const maxTilt = MathUtils.degToRad(15);

    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

    return {
      normalizedModel: root,
      fitHalfHeight:
        (horizontalSpan * Math.sin(maxTilt) + verticalSpan * Math.cos(maxTilt)) / 2 + 0.08,
      fitHalfWidth: horizontalSpan / 2 + 0.28,
      fitHalfDepth:
        (horizontalSpan * Math.cos(maxTilt) + verticalSpan * Math.sin(maxTilt)) / 2 + 0.08,
    };
  }, [scene]);

  useEffect(() => {
    const perspectiveCamera = camera as PerspectiveCamera;
    const halfFov = MathUtils.degToRad(perspectiveCamera.fov / 2);
    const horizontalHalfFov = Math.atan(Math.tan(halfFov) * perspectiveCamera.aspect);
    const safeDistance = Math.max(
      fitHalfDepth + (fitHalfHeight / Math.tan(halfFov)) * 1.05,
      fitHalfDepth + (fitHalfWidth / Math.tan(horizontalHalfFov)) * 1.05,
    );
    const cameraDistance = Math.max(perspectiveCamera.position.length(), safeDistance);

    perspectiveCamera.position.set(0, 0, cameraDistance);
    perspectiveCamera.updateProjectionMatrix();
  }, [camera, fitHalfDepth, fitHalfHeight, fitHalfWidth]);

  useEffect(() => {
    const oldTimer = pendingAssetDisposals.get(url);
    if (oldTimer !== undefined) {
      window.clearTimeout(oldTimer);
      pendingAssetDisposals.delete(url);
    }

    return () => {
      // The short delay allows React StrictMode's development remount to reuse
      // the cached GLB while still releasing it when the customer changes slides.
      const timer = window.setTimeout(() => {
        disposeSceneResources(scene);
        useGLTF.clear(url);
        pendingAssetDisposals.delete(url);
      }, 600);

      pendingAssetDisposals.set(url, timer);
    };
  }, [scene, url]);

  useEffect(() => {
    const group = modelRef.current;
    if (!group) return;

    group.scale.setScalar(reducedMotion ? 1 : 0.82);
    group.position.x = reducedMotion ? 0 : direction === "next" ? 0.28 : -0.28;
    group.rotation.y = reducedMotion ? 0 : direction === "next" ? -0.36 : 0.36;
  }, [direction, reducedMotion, url]);

  useFrame((_, delta) => {
    const group = modelRef.current;
    if (!group || reducedMotion) return;

    const scale = MathUtils.damp(group.scale.x, 1, 5, delta);
    group.scale.setScalar(scale);
    group.position.x = MathUtils.damp(group.position.x, 0, 5, delta);
    group.rotation.y = MathUtils.damp(group.rotation.y, 0, 5, delta);
  });

  return (
    <group ref={modelRef}>
      <primitive object={normalizedModel} dispose={null} />
    </group>
  );
}

function ProductOrbitControls({ reducedMotion }: { reducedMotion: boolean }) {
  const [isInteracting, setIsInteracting] = useState(false);
  const idleTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (idleTimer.current !== undefined) window.clearTimeout(idleTimer.current);
    };
  }, []);

  const pauseAutoRotate = () => {
    if (idleTimer.current !== undefined) window.clearTimeout(idleTimer.current);
    setIsInteracting(true);
  };

  const resumeAutoRotate = () => {
    if (reducedMotion) return;
    if (idleTimer.current !== undefined) window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIsInteracting(false), 1100);
  };

  return (
    <OrbitControls
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      enableZoom
      minDistance={3.2}
      maxDistance={7}
      minPolarAngle={(Math.PI * 5) / 12}
      maxPolarAngle={(Math.PI * 7) / 12}
      autoRotate={!isInteracting && !reducedMotion}
      autoRotateSpeed={0.45}
      onStart={pauseAutoRotate}
      onEnd={resumeAutoRotate}
    />
  );
}

function Hero3DProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<SlideDirection>("next");
  const [retryKey, setRetryKey] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const activeIndexRef = useRef(0);
  const transitionTimer = useRef<number | undefined>(undefined);
  const activeProduct = featuredProducts[activeIndex];

  useEffect(
    () => () => {
      if (transitionTimer.current !== undefined) {
        window.clearTimeout(transitionTimer.current);
      }
    },
    [],
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 640px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionPreferences = () => {
      setIsMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    updateMotionPreferences();
    mobileQuery.addEventListener("change", updateMotionPreferences);
    motionQuery.addEventListener("change", updateMotionPreferences);

    return () => {
      mobileQuery.removeEventListener("change", updateMotionPreferences);
      motionQuery.removeEventListener("change", updateMotionPreferences);
    };
  }, []);

  const showProduct = (index: number, nextDirection: SlideDirection) => {
    const nextIndex = (index + featuredProducts.length) % featuredProducts.length;
    if (nextIndex === activeIndexRef.current) return;

    activeIndexRef.current = nextIndex;
    setDirection(nextDirection);
    setIsLeaving(true);

    if (transitionTimer.current !== undefined) {
      window.clearTimeout(transitionTimer.current);
    }

    transitionTimer.current = window.setTimeout(() => {
      setRetryKey(0);
      setActiveIndex(nextIndex);
      setIsLeaving(false);
    }, 180);
  };

  const showNext = () => showProduct(activeIndexRef.current + 1, "next");
  const showPrevious = () => showProduct(activeIndexRef.current - 1, "previous");

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }
  };

  const canvasFallback = (
    <div className="flex h-full items-center justify-center px-8 text-center text-sm text-smarttech-navy/75">
      3D preview is unavailable in this browser.
    </div>
  );

  return (
    <div className="w-full max-w-2xl">
      <div
        className="relative aspect-[1.12/1] min-h-[340px] outline-none sm:min-h-[420px] lg:min-h-[460px]"
        role="region"
        aria-label="Interactive SmartTech 3D product carousel"
        aria-roledescription="carousel"
        aria-describedby="hero-3d-instructions"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <div
          className="pointer-events-none absolute inset-[3%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.74),rgba(255,255,255,0.2)_50%,transparent_76%)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-[14%] rounded-full border border-white/30"
          aria-hidden="true"
        />

        <Canvas
          camera={{ position: [0, 0, 4.8], fov: 35 }}
          dpr={isMobile ? 1 : [1, 1.5]}
          className={`transition-opacity duration-200 ${isLeaving ? "opacity-0" : "opacity-100"}`}
          gl={{
            alpha: true,
            antialias: !isMobile,
            powerPreference: "high-performance",
          }}
          fallback={canvasFallback}
          onCreated={({ gl }) => gl.setClearColor("#000000", 0)}
        >
          <ambientLight intensity={1.55} />
          <directionalLight position={[3.5, 4, 5]} intensity={2.5} />
          <directionalLight position={[-4, 1.5, -3]} color="#60C1E5" intensity={1.8} />
          <pointLight position={[0, -2.5, 3]} color="#A0E0EF" intensity={0.75} />

          <SceneErrorBoundary
            key={`${activeProduct.modelUrl}-${retryKey}`}
            onRetry={() => setRetryKey((key) => key + 1)}
          >
            <Suspense fallback={<ModelLoadingIndicator />}>
              <GLBProduct
                url={activeProduct.modelUrl}
                direction={direction}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </SceneErrorBoundary>

          <ProductOrbitControls reducedMotion={reducedMotion} />
        </Canvas>

        <button
          type="button"
          onClick={showPrevious}
          aria-label="Show previous 3D product"
          className="absolute left-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-white/90 text-smarttech-navy shadow-lg shadow-smarttech-navy/15 backdrop-blur-sm transition hover:scale-105 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-smarttech-blue focus-visible:ring-offset-2 focus-visible:ring-offset-smarttech-light motion-reduce:transition-none motion-reduce:hover:scale-100 sm:left-2 sm:h-12 sm:w-12"
        >
          <ChevronLeft size={23} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={showNext}
          aria-label="Show next 3D product"
          className="absolute right-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-white/90 text-smarttech-navy shadow-lg shadow-smarttech-navy/15 backdrop-blur-sm transition hover:scale-105 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-smarttech-blue focus-visible:ring-offset-2 focus-visible:ring-offset-smarttech-light motion-reduce:transition-none motion-reduce:hover:scale-100 sm:right-2 sm:h-12 sm:w-12"
        >
          <ChevronRight size={23} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-1 rounded-2xl border border-white/65 bg-white/55 p-4 shadow-sm shadow-smarttech-navy/5 backdrop-blur-sm sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-smarttech-blue sm:text-[11px]">
              Featured Device
            </p>
            <h2 className="mt-1 text-lg font-bold text-smarttech-navy sm:text-xl">
              {activeProduct.name}
            </h2>
            <p className="mt-1 max-w-md text-xs leading-5 text-slate-600 sm:text-sm">
              {activeProduct.description}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-smarttech-blue/15 bg-white/70 px-3 py-1 text-xs font-semibold tabular-nums text-smarttech-blue">
            {String(activeIndex + 1).padStart(2, "0")} / {String(featuredProducts.length).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-smarttech-navy/10 pt-3">
          <p id="hero-3d-instructions" className="text-[11px] font-medium text-smarttech-navy/65 sm:text-xs">
            Drag to rotate · scroll or pinch to zoom
          </p>
          <div className="flex items-center gap-1.5" role="group" aria-label="Choose a featured 3D product">
            {featuredProducts.map((product, index) => (
              <button
                key={product.name}
                type="button"
                onClick={() => showProduct(index, index >= activeIndex ? "next" : "previous")}
                aria-label={`Show ${product.name}`}
                aria-pressed={index === activeIndex}
                className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-smarttech-blue focus-visible:ring-offset-2 motion-reduce:transition-none ${
                  index === activeIndex
                    ? "w-6 bg-smarttech-blue"
                    : "w-2.5 bg-smarttech-navy/25 hover:bg-smarttech-navy/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

export default Hero3DProductShowcase;
