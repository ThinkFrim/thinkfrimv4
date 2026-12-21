'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const sync = useRef(() => {});
  const [ready, setReady] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const element = canvas.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let scene: ReturnType<typeof import('./knot').createKnot> = null;
    let visible = false;
    let loading = false;
    let disposed = false;
    let failed = false;

    function fallback() {
      failed = true;
      scene?.dispose();
      scene = null;
      setReady(false);
    }

    async function update() {
      if (disposed || failed) return;
      const show = visible && !document.hidden && !motion.matches;
      if (scene) {
        scene.running(show && !paused.current);
        setReady(!motion.matches);
      } else if (show && !loading) {
        loading = true;
        try {
          const { createKnot } = await import('./knot');
          if (disposed || motion.matches) return;
          scene = createKnot(element);
          if (!scene) return fallback();
          setReady(true);
          scene.running(visible && !document.hidden && !paused.current);
        } catch {
          if (!disposed) fallback();
        } finally {
          loading = false;
        }
      }
    }

    sync.current = update;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    element.addEventListener('webglcontextlost', fallback);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      disposed = true;
      observer.disconnect();
      element.removeEventListener('webglcontextlost', fallback);
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      scene?.dispose();
    };
  }, []);

  return (
    <div className={ready ? 'sculpture rendered' : 'sculpture'}>
      <Image src="/images/form.webp" width={1254} height={1254} priority alt="" sizes="(max-width: 800px) 90vw, 48vw" />
      <canvas ref={canvas} aria-hidden="true" />
      {ready && (
        <button
          type="button"
          className="motion-toggle"
          aria-label={stopped ? 'Resume 3D animation' : 'Pause 3D animation'}
          onClick={() => {
            paused.current = !paused.current;
            setStopped(paused.current);
            sync.current();
          }}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d={stopped ? 'M3 1 15 8 3 15Z' : 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z'} />
          </svg>
        </button>
      )}
    </div>
  );
}
