import {useEffect, useRef, useState, type PointerEvent} from 'react';
import type {ModuleCover} from '../config/launchConfig';

interface ModulesLoopProps {
  modules: readonly ModuleCover[];
}

export function ModulesLoop({modules}: ModulesLoopProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const trackHalfRef = useRef<number>(0);
  const virtualScrollRef = useRef<number>(0);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const updateHalfWidth = () => {
      trackHalfRef.current = el.scrollWidth / 2;
    };

    updateHalfWidth();
    virtualScrollRef.current = el.scrollLeft;
    window.addEventListener('resize', updateHalfWidth);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return () => window.removeEventListener('resize', updateHalfWidth);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!isDraggingRef.current && trackHalfRef.current > 0) {
        const speedPxPerMs = isHoveringRef.current ? 0.014 : 0.042;
        virtualScrollRef.current += dt * speedPxPerMs;
        if (virtualScrollRef.current >= trackHalfRef.current) {
          virtualScrollRef.current -= trackHalfRef.current;
        }
        el.scrollLeft = virtualScrollRef.current;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateHalfWidth);
    };
  }, [modules.length]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || e.pointerType === 'touch') return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragScrollLeftRef.current = el.scrollLeft;
    virtualScrollRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !isDraggingRef.current) return;
    const delta = e.clientX - dragStartXRef.current;
    let nextScroll = dragScrollLeftRef.current - delta;
    const half = trackHalfRef.current;
    if (half > 0) {
      if (nextScroll < 0) nextScroll += half;
      if (nextScroll >= half) nextScroll -= half;
    }
    virtualScrollRef.current = nextScroll;
    el.scrollLeft = nextScroll;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (scrollerRef.current) {
      virtualScrollRef.current = scrollerRef.current.scrollLeft;
      if (scrollerRef.current.hasPointerCapture(e.pointerId)) {
        scrollerRef.current.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleScrollWrap = () => {
    const el = scrollerRef.current;
    const half = trackHalfRef.current;
    if (!el || half <= 0) return;
    if (el.scrollLeft >= half) {
      el.scrollLeft -= half;
      virtualScrollRef.current = el.scrollLeft;
      return;
    }
    if (Math.abs(el.scrollLeft - virtualScrollRef.current) > 4) {
      virtualScrollRef.current = el.scrollLeft;
    }
  };

  return (
    <div
      className="relative mt-6 w-full"
      onMouseEnter={() => {
        isHoveringRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveringRef.current = false;
      }}
    >
      <div
        ref={scrollerRef}
        onScroll={handleScrollWrap}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Capas dos 6 módulos do CÓDIGO 27 em carrossel contínuo"
        className={`carousel-edge-mask scrollbar-none flex w-full overflow-x-auto touch-pan-x select-none py-6 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div className="flex shrink-0 items-center gap-5 sm:gap-6 pr-5 sm:pr-6">
          {modules.map((mod) => (
            <ModuleLoopCard key={`primary-${mod.number}`} module={mod} />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-5 sm:gap-6 pr-5 sm:pr-6"
        >
          {modules.map((mod) => (
            <ModuleLoopCard key={`loop-${mod.number}`} module={mod} isDuplicate />
          ))}
        </div>
      </div>
    </div>
  );
}

function ModuleLoopCard({
  module,
  isDuplicate = false,
}: {
  module: ModuleCover;
  isDuplicate?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="group relative w-[160px] sm:w-[196px] shrink-0">
      {/* Brilho elétrico permanente atrás de cada módulo durante todo o loop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#168BFF]/26 blur-xl transition-opacity duration-200 group-hover:bg-[#168BFF]/40"
      />
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-[#168BFF]/45 bg-[#070B14] shadow-[0_0_26px_rgba(22,139,255,0.28)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:border-[#60B2FF]/75">
        {!failed ? (
          <img
            src={module.imagePath}
            alt={isDuplicate ? '' : module.alt}
            width={200}
            height={300}
            draggable={false}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-contain bg-[#05070D] pointer-events-none"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
            <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#168BFF]">
              MÓDULO {module.number}
            </span>
            <span className="mt-2 font-display text-sm font-bold text-white">
              {module.title}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
