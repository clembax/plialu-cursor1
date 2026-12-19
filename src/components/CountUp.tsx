import { useEffect, useRef, useState } from 'react';

type CountUpProps = {
  value: number;
  className?: string;
};

const format = (value: number) => Math.round(value).toLocaleString('fr-FR');

export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const wide = window.matchMedia('(min-width: 768px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    let played = false;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      observer?.disconnect();
      observer = undefined;
    };

    const showFinal = () => {
      stop();
      setDisplay(value);
    };

    const play = () => {
      if (played) return;
      played = true;
      observer?.disconnect();
      observer = undefined;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1000);
        const eased = 1 - (1 - progress) ** 3;
        setDisplay(value * eased);
        if (progress < 1) frame = requestAnimationFrame(tick);
        else setDisplay(value);
      };
      frame = requestAnimationFrame(tick);
    };

    const inTriggerZone = () => {
      const box = element.getBoundingClientRect();
      if (box.height <= 0) return false;
      const limit = window.innerHeight * 0.8;
      return box.top >= 0 && box.bottom <= limit && box.left >= 0 && box.right <= window.innerWidth;
    };

    const arm = () => {
      if (!wide.matches || reduce.matches) {
        stop();
        played = true;
        setDisplay(value);
        return;
      }
      if (played) return;
      stop();
      if (inTriggerZone()) {
        play();
        return;
      }
      setDisplay(0);
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 1) play();
        },
        { rootMargin: '0px 0px -20% 0px', threshold: 1 },
      );
      observer.observe(element);
    };

    arm();
    wide.addEventListener('change', arm);
    reduce.addEventListener('change', arm);

    return () => {
      wide.removeEventListener('change', arm);
      reduce.removeEventListener('change', arm);
      stop();
    };
  }, [value]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {format(display)}
    </span>
  );
}
