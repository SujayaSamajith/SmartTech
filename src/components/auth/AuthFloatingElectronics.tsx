import { lazy, Suspense } from "react";

const FloatingElectronics = lazy(() => import("./FloatingElectronics"));

function AuthFloatingElectronics() {
  return (
    <Suspense fallback={<div className="h-[150px] w-full sm:h-[180px] lg:h-[210px]" aria-hidden="true" />}>
      <FloatingElectronics />
    </Suspense>
  );
}

export default AuthFloatingElectronics;
