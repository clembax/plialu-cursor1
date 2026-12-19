import { useEffect, useRef } from 'react';
import { Link } from 'react-router';

const CLD = 'https://res.cloudinary.com/dyiup6v5x/image/upload';

const STEPS = [
  {
    n: '01',
    id: 'bureau-etudes',
    name: 'Bureau des méthodes',
    path: 'v1797700907/PLIALU_Mai24_127_G_Perret_rgvmqr.webp',
    alt: "Bureau des méthodes PLIALU : modélisation 3D d'une pièce pliée",
  },
  {
    n: '02',
    id: 'deroulage-mise-format',
    name: 'Déroulage',
    path: 'v1797700903/PLIALU_Mai24_029_G_Perret_zs55gx.webp',
    alt: "Déroulage : bobine d'aluminium sur la ligne de déroulage PLIALU",
  },
  {
    n: '03',
    id: 'thermolaquage-plat',
    name: 'Thermolaquage',
    path: 'v1797700890/PLIALU_Juin24_245_G_Perret_vbr7cd.webp',
    alt: "Thermolaquage : nuancier RAL de l'atelier de laquage Infinimetal",
  },
  {
    n: '04',
    id: 'pliage-automatise',
    name: 'Pliage',
    path: 'v1797700906/PLIALU_Mai24_072_G_Perret_tkzwt7.webp',
    alt: 'Pliage : profils aluminium pliés sur presse plieuse chez PLIALU',
  },
  {
    n: '05',
    id: 'assemblage-finitions',
    name: 'Soudure et assemblage',
    path: 'v1780324806/Asssemblage-800px_fceub5.webp',
    alt: "Soudure et assemblage : angle soudé d'une pièce aluminium",
  },
  {
    n: '06',
    id: 'logistique-expedition',
    name: 'Logistique',
    path: 'v1780325091/Logistique-800px_a0giss.webp',
    alt: "Logistique : camion de livraison devant l'usine PLIALU",
  },
] as const;

const imageUrl = (path: string, w: number, h: number) =>
  `${CLD}/f_auto,q_auto,c_fill,w_${w},h_${h}/${path}`;

export function StepsStrip() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cards = scroller.querySelectorAll<HTMLElement>('.steps-strip__card');
    let pos = scroller.scrollLeft;
    let frame = 0;
    let hover = false;
    let dragging = false;
    let touchPaused = false;
    let touchTimer = 0;
    let nudgeLeft = 0;
    let nudged = false;
    let dragArmed = false;
    let dragMoved = false;
    let suppressClick = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let pointerId = -1;

    const loopWidth = () => {
      const first = cards[0];
      const seventh = cards[6];
      if (!first || !seventh) return scroller.scrollWidth / 2;
      return seventh.offsetLeft - first.offsetLeft;
    };

    const wrap = () => {
      const width = loopWidth();
      if (width <= 0) return;
      while (pos >= width) pos -= width;
      while (pos < 0) pos += width;
    };

    const apply = () => {
      wrap();
      scroller.scrollLeft = pos;
    };

    const motionOff = () => reduce.matches;

    const tick = () => {
      frame = 0;
      if (Math.abs(scroller.scrollLeft - pos) > 2) pos = scroller.scrollLeft;

      const blocked = hover || dragging || touchPaused || dragArmed;
      if (!motionOff() && !blocked) {
        if (nudgeLeft > 0.4) {
          const d = nudgeLeft * 0.08;
          pos += d;
          nudgeLeft -= d;
        } else {
          nudgeLeft = 0;
          pos += 0.5;
        }
        apply();
      }

      frame = requestAnimationFrame(tick);
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') hover = true;
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') hover = false;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      dragArmed = true;
      dragMoved = false;
      dragging = false;
      dragStartX = event.clientX;
      dragStartScroll = scroller.scrollLeft;
      pointerId = event.pointerId;
      pos = scroller.scrollLeft;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragArmed || event.pointerType !== 'mouse') return;
      const dx = event.clientX - dragStartX;
      if (!dragMoved && Math.abs(dx) > 5) {
        dragMoved = true;
        dragging = true;
        scroller.classList.add('is-dragging');
        scroller.setPointerCapture(pointerId);
      }
      if (!dragMoved) return;
      pos = dragStartScroll - dx;
      apply();
    };

    const endDrag = () => {
      if (dragMoved) suppressClick = true;
      dragArmed = false;
      dragging = false;
      dragMoved = false;
      scroller.classList.remove('is-dragging');
      pos = scroller.scrollLeft;
    };

    const onClickCapture = (event: MouseEvent) => {
      if (!suppressClick) return;
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    };

    const onDragStart = (event: DragEvent) => {
      event.preventDefault();
    };

    const onTouchStart = () => {
      touchPaused = true;
      window.clearTimeout(touchTimer);
    };

    const onTouchEnd = () => {
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => {
        touchPaused = false;
        pos = scroller.scrollLeft;
      }, 3000);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (nudged || motionOff()) return;
        if (entry.intersectionRatio >= 0.6) {
          nudged = true;
          nudgeLeft = 140;
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(scroller);

    scroller.addEventListener('pointerenter', onEnter);
    scroller.addEventListener('pointerleave', onLeave);
    scroller.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    scroller.addEventListener('click', onClickCapture, true);
    scroller.addEventListener('dragstart', onDragStart);
    scroller.addEventListener('touchstart', onTouchStart, { passive: true });
    scroller.addEventListener('touchend', onTouchEnd, { passive: true });
    scroller.addEventListener('touchcancel', onTouchEnd, { passive: true });

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(touchTimer);
      observer.disconnect();
      scroller.removeEventListener('pointerenter', onEnter);
      scroller.removeEventListener('pointerleave', onLeave);
      scroller.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      scroller.removeEventListener('click', onClickCapture, true);
      scroller.removeEventListener('dragstart', onDragStart);
      scroller.removeEventListener('touchstart', onTouchStart);
      scroller.removeEventListener('touchend', onTouchEnd);
      scroller.removeEventListener('touchcancel', onTouchEnd);
      scroller.classList.remove('is-dragging');
    };
  }, []);

  const cards = [...STEPS, ...STEPS];

  return (
    <div className="steps-strip relative bg-[#0C242D] pb-6">
      <div
        ref={scrollerRef}
        className="steps-strip__scroller flex overflow-x-auto px-6"
        aria-label="Les étapes de fabrication en images"
      >
        {cards.map((step, index) => {
          const repeat = index >= STEPS.length;
          return (
            <Link
              key={`${step.id}-${index}`}
              to={`/expertises#${step.id}`}
              className="steps-strip__card group relative mr-4 block h-[220px] w-[330px] flex-none overflow-hidden rounded-2xl bg-[#0E2A33] max-md:mr-3 max-md:h-[168px] max-md:w-[250px]"
              aria-hidden={repeat ? true : undefined}
              tabIndex={repeat ? -1 : undefined}
            >
              <img
                src={imageUrl(step.path, 660, 440)}
                srcSet={`${imageUrl(step.path, 330, 220)} 330w, ${imageUrl(step.path, 660, 440)} 660w`}
                sizes="(max-width: 767px) 250px, 330px"
                alt={repeat ? '' : step.alt}
                loading="lazy"
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-[transform,filter] duration-500 ease-out"
              />
              <span className="steps-strip__veil absolute inset-0 flex items-end p-[18px] max-md:p-3.5">
                <span>
                  <b className="block font-display text-xs font-bold tracking-[0.08em] text-white/60">{step.n}</b>
                  <strong className="mt-1 block font-display text-[21px] font-bold leading-tight tracking-[-0.02em] text-white max-md:text-[17px]">
                    {step.name}
                  </strong>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
