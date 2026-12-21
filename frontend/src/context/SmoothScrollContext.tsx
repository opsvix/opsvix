"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollContextValue = {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: { immediate?: boolean; offset?: number },
  ) => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(
  null,
);

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

type SmoothScrollProviderProps = {
  children: React.ReactNode;
  paused?: boolean;
};

export function SmoothScrollProvider({
  children,
  paused = false,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(paused);
  const pathname = usePathname();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    instance.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = instance;

    if (pausedRef.current) {
      instance.stop();
    }

    return () => {
      gsap.ticker.remove(onTick);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    const instance = lenisRef.current;
    if (!instance) return;
    if (paused) {
      instance.stop();
    } else {
      instance.start();
    }
  }, [paused]);

  useEffect(() => {
    const instance = lenisRef.current;
    if (!instance) return;

    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        instance.scrollTo(target, { immediate: true });
      }
    } else {
      instance.scrollTo(0, { immediate: true });
    }

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const scrollTo = useCallback(
    (
      target: number | string | HTMLElement,
      options?: { immediate?: boolean; offset?: number },
    ) => {
      const instance = lenisRef.current;
      if (instance) {
        instance.scrollTo(target, options);
        return;
      }

      const behavior: ScrollBehavior = options?.immediate ? "auto" : "smooth";
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior });
      } else {
        const el =
          typeof target === "string" ? document.querySelector(target) : target;
        el?.scrollIntoView({ behavior, block: "start" });
      }
    },
    [],
  );

  const value = useMemo(() => ({ scrollTo }), [scrollTo]);

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
