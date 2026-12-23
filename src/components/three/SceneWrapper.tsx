import { ReactNode, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useWebGLAvailable } from '../../hooks/useWebGLAvailable';

const LazyCanvas = lazy(async () => {
  const mod = await import('@react-three/fiber');
  return { default: mod.Canvas };
});

interface SceneWrapperProps {
  children: ReactNode;
  fallback: ReactNode;
  reducedMotion?: boolean;
  caption?: string;
  cameraPosition?: [number, number, number];
  className?: string;
}

export default function SceneWrapper({
  children,
  fallback,
  reducedMotion = false,
  caption,
  cameraPosition = [0, 0, 6.2],
  className = 'h-[320px]',
}: SceneWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const webglAvailable = useWebGLAvailable();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const useFallback = reducedMotion || !webglAvailable;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {useFallback ? (
        <div className="w-full h-full flex items-center justify-center">
          {fallback}
        </div>
      ) : (
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center">
              {fallback}
            </div>
          }
        >
          <LazyCanvas
            dpr={[1, 1.75]}
            frameloop={inView ? 'always' : 'demand'}
            camera={{ position: cameraPosition, fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          >
            {children}
          </LazyCanvas>
        </Suspense>
      )}

      {caption && (
        <p className="pointer-events-none absolute bottom-3 left-4 text-[10px] tracking-[0.22em] uppercase text-[#C8A97E]">
          {caption}
        </p>
      )}
    </div>
  );
}
