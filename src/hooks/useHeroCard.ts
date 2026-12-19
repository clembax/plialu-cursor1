import { useEffect, type RefObject } from 'react';

export function useHeroCard(
  sectionRef: RefObject<HTMLElement | null>,
  imageRef: RefObject<HTMLElement | null>,
  textRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    if (!section || !image || !text) return;

    const wide = window.matchMedia('(min-width: 768px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let active = false;

    const clearMotion = () => {
      image.style.clipPath = '';
      image.style.transform = '';
      text.style.transform = '';
      text.style.opacity = '';
    };

    const clearAll = () => {
      clearMotion();
      image.style.willChange = '';
    };

    const apply = () => {
      frame = 0;
      if (!active) return;
      const distance = section.offsetHeight * 0.85;
      if (distance <= 0) return;
      const p = Math.min(1, Math.max(0, window.scrollY / distance));
      if (p === 0) {
        clearMotion();
        return;
      }
      const e = 1 - (1 - p) ** 2;
      image.style.clipPath = `inset(${e * 13}% ${e * 5}% ${e * 2}% ${e * 5}% round ${e * 28}px)`;
      image.style.transform = `translateY(${e * 40}px)`;
      text.style.transform = `translateY(${-e * 140}px)`;
      text.style.opacity = String(Math.max(1 - p * 1.5, 0));
    };

    const onScroll = () => {
      if (!active || frame) return;
      frame = requestAnimationFrame(apply);
    };

    const sync = () => {
      const next = wide.matches && !reduce.matches;
      if (next === active) return;
      active = next;
      cancelAnimationFrame(frame);
      frame = 0;
      if (!active) {
        clearAll();
        return;
      }
      image.style.willChange = 'clip-path';
      apply();
    };

    sync();
    wide.addEventListener('change', sync);
    reduce.addEventListener('change', sync);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      wide.removeEventListener('change', sync);
      reduce.removeEventListener('change', sync);
      window.removeEventListener('scroll', onScroll);
      clearAll();
    };
  }, [sectionRef, imageRef, textRef]);
}
