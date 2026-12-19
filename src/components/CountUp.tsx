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
        const progress = Math.min(1, (now - start) / 1300);
        const eased = 1 - (1 - progress) ** 3;
        setDisplay(value * eased);
        if (progress < 1) frame = requestAnimationFrame(tick);
        else setDisplay(value);
      };
      frame = requestAnimationFrame(tick);
    };

    const visibleRatio = () => {
      const box = element.getBoundingClientRect();
      if (box.height <= 0) return 0;
      const visible = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0);
      return Math.max(0, visible) / box.height;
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
      if (visibleRatio() >= 0.6) {
        played = true;
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.intersectionRatio >= 0.6) play();
        },
        { threshold: 0.6 },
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
