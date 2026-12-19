import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Clock, Mail, MapPin, Phone, Play } from 'lucide-react';
import * as DS from '../components/ds/ds';
import ScrollCue from '../components/ScrollCue';
import PortfolioGrid from '../../PortfolioGrid';
import { PROJECTS } from '../../projects';
import { MobileCarousel } from '../components/MobileCarousel';
import { LeadText } from '../components/LeadText';
import { CountUp } from '../components/CountUp';
import { StepsStrip } from '../components/StepsStrip';
import { homeProjects } from '../data/homeProjects';
import { setHeroCtaVisible } from '../heroCtaStore';
import { useHeroCard } from '../hooks/useHeroCard';

export function HomePage(props: {
  goContactForm: () => void;
  openProject: (id: string) => void;
  teaserVideoRef: React.RefObject<HTMLVideoElement | null>;
  portfolioYearMin: number;
  portfolioYearMax: number;
}) {
  const { goContactForm, openProject, teaserVideoRef, portfolioYearMin, portfolioYearMax } = props;
  const heroCtaRef = useRef<HTMLButtonElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  useHeroCard(heroSectionRef, heroImageRef, heroTextRef);
  useEffect(() => {
    const cta = heroCtaRef.current;
    if (!cta) return;
    // Marge haute négative : hauteur du header déplié (h-24).
    const observer = new IntersectionObserver(
      ([entry]) => setHeroCtaVisible(entry.isIntersecting),
      { rootMargin: '-96px 0px 0px 0px', threshold: 0 },
    );
    observer.observe(cta);
    return () => {
      observer.disconnect();
      setHeroCtaVisible(true);
    };
  }, []);

  return (
        <>
          {/* 1. HERO SECTION (DARK) */}
          <section ref={heroSectionRef} className="relative w-full overflow-hidden bg-[#071318]" style={{ minHeight: '100svh' }}>
            <div ref={heroImageRef} className="absolute inset-0 z-0">
              <picture>
                <source media="(max-width: 800px)" srcSet="https://res.cloudinary.com/dyiup6v5x/image/upload/v1771414327/Hero-800px_emwjxr.webp" />
                <source media="(max-width: 1200px)" srcSet="https://res.cloudinary.com/dyiup6v5x/image/upload/v1771414327/Hero-1200px_vuuw2q.webp" />
                <img src="https://res.cloudinary.com/dyiup6v5x/image/upload/v1771414327/Hero-1600px_zpvubh.webp" className="hero-settle h-full w-full object-cover" loading="eager" alt="L'expertise métallique industrielle PLIALU" />
              </picture>
              <div className="hero-veil-in absolute inset-0 z-10 bg-gradient-to-b from-[#0e2a33]/70 to-[#071318]/90"></div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-full" style={{ background: 'linear-gradient(180deg, rgba(7, 19, 24, 0) 0%, rgba(7, 19, 24, 0.10) 60%, rgba(7, 19, 24, 0.55) 85%, #071318 100%)' }}></div>
            </div>
            <div ref={heroTextRef} className="relative z-30 w-full max-w-7xl mx-auto px-6 pt-48 md:pt-[272px] pb-16">
              <div className="max-w-7xl">
                <div className="mb-16 md:mb-24">
                  <h1 className={`${DS.H1} text-white`}>
                    <span className="hero-rise block" style={{ '--d': '0.35s' } as React.CSSProperties}>SOLUTIONS MÉTALLIQUES <span className="whitespace-nowrap">SUR MESURE</span></span>
                    <span className="hero-rise block" style={{ '--d': '0.45s' } as React.CSSProperties}>pour l'enveloppe du bâtiment</span>
                  </h1>
                  <div className="hero-rise" style={{ '--d': '0.6s' } as React.CSSProperties}>
                    <p className={`${DS.LEAD_DARK} mt-6 md:max-w-[45rem]`}>PLIALU conçoit, plie et thermolaque sur mesure les pièces en aluminium et en acier de l'enveloppe du bâtiment, dans son usine intégrée près de Lyon.</p>
                  </div>
                </div>
                <div className="hero-rise flex flex-col xl:flex-row items-start xl:items-center gap-4 xl:gap-8" style={{ '--d': '0.75s' } as React.CSSProperties}>
                  <button ref={heroCtaRef} onClick={goContactForm} className={`${DS.BTN_PRIMARY} w-full sm:w-auto`}>Demander un devis</button>
                  <ul className="flex flex-col gap-1.5 text-sm font-normal leading-5 text-white/70 xl:flex-row xl:items-center xl:gap-6">
                    <li>Réponse sous 48&nbsp;h</li>
                    <li>Chargé d'affaires technique</li>
                    <li>Plans DXF et DWG acceptés</li>
                  </ul>
                </div>
              </div>
            </div>
            <ScrollCue tone="dark" className="hero-rise" style={{ '--d': '1.1s' } as React.CSSProperties} />
          </section>

          <div className="bg-[#071318]">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-9 pt-8 pb-10 lg:grid-cols-4 lg:gap-8 lg:pt-10 lg:pb-[72px]">
                <div>
                  <div className="flex h-12 items-baseline gap-2 font-display text-5xl font-semibold leading-none tracking-[-0.05em] text-white lg:h-[72px] lg:text-[72px]">
                    <CountUp value={20} />
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-white/55 lg:mt-3.5 lg:text-[15px]">ans d'expertise</p>
                </div>
                <div>
                  <div className="flex h-12 items-baseline gap-2 font-display text-5xl font-semibold leading-none tracking-[-0.05em] text-white lg:h-[72px] lg:text-[72px]">
                    <CountUp value={7000} />
                    <span className="text-xl font-semibold tracking-[-0.02em] text-white/55 lg:text-[26px]">m²</span>
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-white/55 lg:mt-3.5 lg:text-[15px]">d'ateliers</p>
                </div>
                <div>
                  <div className="flex h-12 items-baseline gap-2 font-display text-5xl font-semibold leading-none tracking-[-0.05em] text-white lg:h-[72px] lg:text-[72px]">
                    <CountUp value={3} />
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-white/55 lg:mt-3.5 lg:text-[15px]">lignes intégrées</p>
                </div>
                <div>
                  <div className="flex h-12 items-center lg:h-[72px]">
                    <img
                      src="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,w_160/v1771500844/logo_qf_kzo395.png"
                      srcSet="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,w_80/v1771500844/logo_qf_kzo395.png 80w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,w_160/v1771500844/logo_qf_kzo395.png 160w"
                      sizes="(max-width: 1023px) 80px, 120px"
                      alt="Logo Qualicoat"
                      className="h-10 w-auto brightness-0 invert lg:h-[58px]"
                    />
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-white/55 lg:mt-3.5 lg:text-[15px]">Thermolaquage certifié Qualicoat</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. NOS EXPERTISES (DARK) */}
          <section id="expertise" className="pt-16 md:pt-20 pb-16 md:pb-24 section--dark" style={{ background: 'linear-gradient(180deg, #071318 0%, #0D2630 80%, #0C242D 100%)' }}>
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-20 items-center lg:items-stretch">
                <div>
                  <div className="mb-16">
                    <h2 className={`${DS.H2} text-white`}>Trois métiers sous le même toit</h2>
                    <LeadText tone="dark" className={`${DS.LEAD_DARK} mt-6`} lead="Chez PLIALU, le déroulage, le pliage et le thermolaquage se font dans la même usine, à Civrieux." rest=" Du bureau des méthodes à la livraison, chaque étape est réalisée en interne, sans sous-traitant entre deux opérations." />
                  </div>
                  <Link to="/expertises" className={DS.ACTION_DARK}>
                    Découvrir nos expertises
                    <ArrowRight aria-hidden="true" size="1em" className={DS.ACTION_ARROW} />
                  </Link>
                </div>
                <div className="relative aspect-square md:aspect-video lg:aspect-auto lg:h-full overflow-hidden rounded-[20px] border border-white/10 bg-[#071318] group">
                  <img
                    src="https://res.cloudinary.com/dyiup6v5x/image/upload/v1771508868/Expertise-1200_rb2ubu.webp"
                    srcSet="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_800/v1771508868/Expertise-1200_rb2ubu.webp 800w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1200/v1771508868/Expertise-1200_rb2ubu.webp 1200w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1600/v1771508868/Expertise-1200_rb2ubu.webp 1600w"
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className={`w-full h-full object-cover object-bottom lg:absolute lg:inset-0 ${DS.CARD_IMG_ZOOM}`}
                    alt="Opérateur réalisant la fabrication de pièces métalliques sur mesure sur presse plieuse"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </section>

          <StepsStrip />

          {/* Section dédiée : vidéo Teaser (loop, muette, lecture au scroll) */}
          <section
            id="teaser-video"
            className="vid-scroll relative pt-10 pb-16 md:pb-32 section--dark"
            style={{ background: 'linear-gradient(180deg, #0C242D 0%, #071318 100%)' }}
          >
            <div className="vid-pin">
            <div className="max-w-7xl mx-auto px-6 z-10">
              <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-16 items-center">
                {/* Colonne gauche : vidéo teaser */}
                <div className="vid-slot w-full">
                  <Link
                    to="/expertises#video-complete"
                    aria-label="Voir la vidéo complète de l'usine PLIALU (2 minutes)"
                    className="vid-frame group block w-full text-left rounded-[20px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FD48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071318]"
                  >
                    <div className="relative rounded-[20px] overflow-hidden border border-white/10 bg-black/40 aspect-[12/5] cursor-pointer">
                      {/* Vidéo */}
                      <video
                        ref={teaserVideoRef}
                        className={`absolute inset-0 w-full h-full object-cover ${DS.CARD_IMG_ZOOM}`}
                        loop
                        muted
                        playsInline
                        aria-label="Teaser vidéo PLIALU"
                      >
                        <source media="(min-width: 768px)" src="https://res.cloudinary.com/dyiup6v5x/video/upload/w_1920,q_auto:best/v1773244558/Teaser-Plialu_lqvf75.webm" type="video/webm" />
                        <source media="(min-width: 768px)" src="https://res.cloudinary.com/dyiup6v5x/video/upload/w_1920,f_auto,q_auto:best/v1773244180/Teaser-Plialu_zxa8ml.mp4" type="video/mp4" />
                        <source src="https://res.cloudinary.com/dyiup6v5x/video/upload/w_768,q_auto/v1773244558/Teaser-Plialu_lqvf75.webm" type="video/webm" />
                        <source src="https://res.cloudinary.com/dyiup6v5x/video/upload/w_768,f_auto,q_auto/v1773244180/Teaser-Plialu_zxa8ml.mp4" type="video/mp4" />
                        Votre navigateur ne supporte pas la lecture de vidéos.
                      </video>
                      <div className="vid-cta absolute inset-0 z-10 flex items-center justify-center bg-[#071318]/40 opacity-0 pointer-events-none transition-opacity duration-300 ease-out motion-reduce:transition-none group-hover:opacity-100 group-focus-visible:opacity-100">
                        <div className="flex flex-col items-center gap-3">
                          <span className="inline-flex h-14 w-14 scale-95 items-center justify-center rounded-full border border-white/80 bg-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-100">
                            <Play aria-hidden="true" size={20} className="ml-0.5 text-white" />
                          </span>
                          <span className="text-[13px] font-medium text-white/85">Voir la vidéo complète · 2 min</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* Colonne droite : texte d'accroche */}
                <div className="vid-text">
                  <h2 className={`${DS.H2} text-white lg:w-[calc(100%+8px)]`}>L'usine PLIALU en vidéo</h2>
                  <p className={`${DS.BODY_DARK} mt-6`}>
                    Deux minutes pour voir nos lignes de déroulage, pliage et thermolaquage.
                  </p>
                  <Link
                    to="/expertises"
                    className={`${DS.BTN_PRIMARY} mt-8`}
                  >
                    Voir la visite complète
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </section>

          {/* Section Solutions */}
          <section id="solutions" className="bg-white pt-16 pb-16 md:pt-32 md:pb-24">
            <div className={DS.CONTAINER}>
              <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div className="max-w-3xl">
                  <h2 className={`${DS.H2} text-[#0E2A33]`}>Six domaines d'application pour l'enveloppe du bâtiment</h2>
                </div>
                <Link to="/solutions" className={`${DS.BTN_SECONDARY_LIGHT} shrink-0 self-start md:self-auto`}>
                  Toutes nos solutions
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </Link>
              </div>

              {(() => {
                const CLD = 'https://res.cloudinary.com/dyiup6v5x/image/upload';
                const arrow = (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                );
                const tuiles = [
                  { anchor: 'enduit-mince', title: 'Enduit mince sur isolant', sub: 'Départs, arrêts, couronnements et profilés ITE', img: 'v1794308485/Solutions_enduit_mince_ITE_nhj3ul.webp', alt: 'Enduit mince sur isolant\u00A0: façade ITE avec tableaux et bavettes de fenêtres en aluminium laqué' },
                  { anchor: 'bardage', title: 'Bardage, cassettes et clins', sub: 'Cassettes, clins et habillages de fenêtres', img: 'v1794305547/Image_site_bardage_eam6np.webp', alt: 'Bardage en cassettes de façade aluminium\u00A0: joint en croix et fixations' },
                  { anchor: 'ravalement', title: 'Ravalement de façade', sub: "Bavettes, gouttes d'eau et nez de dalle", img: 'v1794235010/9cd7d856-180e-4fc2-bf46-7c3f938dfa8f_dj4zga.webp', alt: "Ravalement de façade\u00A0: nez de dalle équipé d'une goutte d'eau extrudée en aluminium" },
                  { anchor: 'precadres', title: 'Précadres, portes ou fenêtres', sub: 'Monoblocs soudés puis laqués, prêts à poser', img: 'v1794305764/20201001_141101_resized_bddixg.webp', alt: "Précadre aluminium monobloc soudé dans l'atelier PLIALU, vue de dessus" },
                  { anchor: 'etancheite', title: 'Étanchéité', sub: "Couvertines d'acrotère et bandes de rive", img: 'v1794308485/Solutions_etancheite_couvertine_nofleh.webp', alt: 'Étanchéité de toiture-terrasse\u00A0: couvertine aluminium posée sur acrotère avec son support' },
                  { anchor: 'mob-fob', title: 'MOB, FOB et murs-rideaux', sub: "Pièces techniques pour l'ossature bois", img: 'v1772021847/Welink-1200px_mu1jnb.webp', alt: 'Murs-rideaux et façade métallique du bâtiment WeLink à Lyon 7' },
                ];
                return (
                  <MobileCarousel label="Domaines d'application" tone="light" className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                    {tuiles.map((t) => (
                      <div key={t.anchor}>
                        <Link to={`/solutions#${t.anchor}`} className="group block text-[#0E2A33]">
                          <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#E9EEF0]">
                            <img
                              src={`${CLD}/f_auto,q_auto,c_limit,w_800/${t.img}`}
                              srcSet={`${CLD}/f_auto,q_auto,c_limit,w_400/${t.img} 400w, ${CLD}/f_auto,q_auto,c_limit,w_800/${t.img} 800w, ${CLD}/f_auto,q_auto,c_limit,w_1200/${t.img} 1200w`}
                              sizes="(max-width: 767px) 85vw, (max-width: 1023px) 50vw, 400px"
                              alt={t.alt}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                          </span>
                          <span className="mt-5 flex items-start justify-between gap-4">
                            <span>
                              <h3 className="font-display text-[22px] font-bold leading-snug tracking-[-0.025em] max-md:text-xl">{t.title}</h3>
                              <span className="mt-1.5 block text-[15px] leading-normal text-[#0E2A33]/60">{t.sub}</span>
                            </span>
                            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[#0E2A33]/20 transition-colors duration-200 group-hover:border-[#E2FD48] group-hover:bg-[#E2FD48]">{arrow}</span>
                          </span>
                        </Link>
                        {t.anchor === 'ravalement' ? (
                          <Link to="/goutte-eau-extrudee" className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-[#0E2A33] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#071318]">
                            Goutte d'eau extrudée {arrow}
                          </Link>
                        ) : null}
                      </div>
                    ))}
                  </MobileCarousel>
                );
              })()}
            </div>
          </section>

          <section id="toles-prelaquees" className="toles-open bg-white">
            <div className="toles-open__frame relative h-[620px] overflow-hidden text-white md:h-[780px]">
              <img
                src="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1600/v1797701153/PLIALU_Mai24_014_G_Perret_sxv5fu.webp"
                srcSet="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_800/v1797701153/PLIALU_Mai24_014_G_Perret_sxv5fu.webp 800w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1600/v1797701153/PLIALU_Mai24_014_G_Perret_sxv5fu.webp 1600w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_2400/v1797701153/PLIALU_Mai24_014_G_Perret_sxv5fu.webp 2400w"
                sizes="100vw"
                loading="lazy"
                alt="Tôles aluminium prélaquées Infinimetal empilées et filmées dans l'atelier PLIALU"
                className="toles-open__img absolute inset-0 h-full w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(14,42,51,.8) 0%, rgba(14,42,51,.72) 40%, rgba(7,19,24,.95) 100%)' }} />
              <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-7 pb-10 md:pt-14 md:pb-[72px]">
                <img
                  src="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,w_440/v1780589052/infini_blanc_zvlnn3.png"
                  srcSet="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,w_220/v1780589052/infini_blanc_zvlnn3.png 220w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,w_440/v1780589052/infini_blanc_zvlnn3.png 440w"
                  sizes="(max-width: 767px) 180px, 220px"
                  alt="Logo Infinimetal Laquage Solutions"
                  className="h-auto w-[180px] md:w-[220px]"
                  loading="lazy"
                />
                <div className="flex flex-col items-start gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                  <div>
                    <h2 className="max-w-[760px] font-display text-[38px] font-bold leading-[1.02] tracking-[-0.045em] md:text-[64px]">Tôles prélaquées, laquées chez nous</h2>
                    <p className="mt-5 max-w-[520px] text-base leading-relaxed text-white/80 md:text-lg">Tôles aluminium prélaquées au format et filmées, par Infinimetal, notre marque de thermolaquage. Large choix de teintes RAL.</p>
                    <Link to="/solutions#toles-prelaquees" className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#0E2A33] transition-transform hover:-translate-y-0.5 md:mt-8">
                      Voir les tôles prélaquées
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                  </div>
                  <dl className="flex gap-6 md:gap-10">
                    <div>
                      <dt className="font-display text-[17px] font-bold tracking-[-0.02em] md:text-[22px]">Au format</dt>
                      <dd className="mt-1 text-[13px] font-medium text-white/60">jusqu'à 4 000 mm</dd>
                    </div>
                    <div>
                      <dt className="font-display text-[17px] font-bold tracking-[-0.02em] md:text-[22px]">Qualicoat</dt>
                      <dd className="mt-1 text-[13px] font-medium text-white/60">aluminium certifié</dd>
                    </div>
                    <div>
                      <dt className="font-display text-[17px] font-bold tracking-[-0.02em] md:text-[22px]">Filmées</dt>
                      <dd className="mt-1 text-[13px] font-medium text-white/60">prêtes à plier</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* 4. RÉALISATIONS (DARK) */}
          <section id="projects" className="relative z-10 pt-16 pb-8 md:pt-32 md:pb-16 section--dark" style={{ background: 'linear-gradient(to bottom, #0b1e26 0%, #071318 100%)' }}>
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 max-md:mb-10">
                <div className="max-w-2xl">
                  <h2 className={`${DS.H2} text-white`}>Façades en aluminium réalisées avec nos clients</h2>
                </div>
                <p className="text-[15px] font-medium text-white/55">
                  {PROJECTS.length} réalisations · {portfolioYearMin} à {portfolioYearMax}
                </p>
              </div>
              <PortfolioGrid projects={homeProjects} onOpen={openProject} context="home" />
              <div className="mt-12 flex justify-center">
                <Link
                  to="/portfolio"
                  className={DS.BTN_PRIMARY}
                >
                  Voir les projets
                </Link>
              </div>
            </div>
          </section>

          {/* 6. À PROPOS (DARK) */}
          <section id="propos" className="pt-8 pb-16 md:pt-16 md:pb-32 section--dark overflow-hidden" style={{ background: 'linear-gradient(to bottom, #071318 0%, #0b1e26 100%)' }}>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="group relative rounded-[20px] overflow-hidden aspect-[4/3] border border-white/10 bg-[#071318] order-2 lg:order-1 shadow-2xl">
                  <img
                    src="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1200/v1797589099/plialu.exterieur_lo6hr3.webp"
                    srcSet="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_800/v1797589099/plialu.exterieur_lo6hr3.webp 800w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1200/v1797589099/plialu.exterieur_lo6hr3.webp 1200w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1600/v1797589099/plialu.exterieur_lo6hr3.webp 1600w"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    width={1800}
                    height={1200}
                    className={`w-full h-full object-cover opacity-80 ${DS.CARD_IMG_ZOOM}`}
                    alt="Usine PLIALU de pliage et thermolaquage à Civrieux, près de Lyon, vue de l'extérieur"
                    loading="lazy"
                  />
                </div>
                <div className="order-1 lg:order-2">
                  <div className="mb-16">
                  <h2 className={`${DS.H2} text-white`}>Votre partenaire en pliage et thermolaquage</h2>
                  <LeadText tone="dark" className={`${DS.LEAD_DARK} mt-6`} lead="PLIALU fabrique les pièces pliées et laquées des façadiers, des entreprises de MOB et des entreprises du bâtiment." rest={<> Depuis <strong>son usine près de Lyon</strong>, elle accompagne vos chantiers en <strong>Auvergne-Rhône-Alpes</strong>, partout en France, en Belgique et en Suisse, avec 7 000 m² dédiés au pliage et au thermolaquage sur mesure.</>} />
                  </div>
                  <Link to="/a-propos" className={DS.ACTION_DARK}>En savoir plus sur PLIALU <ArrowRight aria-hidden="true" size="1em" className={DS.ACTION_ARROW} /></Link>
                </div>
              </div>
            </div>
          </section>

          {/* 7. CONTACT (LIGHT) */}
          <section id="contact" className="bg-[#F3F6F7] py-16 md:py-32 section--light">
            <div className="relative z-10 max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-start">
                <div>
                  <h2 className={`${DS.H2} text-[#0E2A33]`}>Un projet pour l'enveloppe du bâtiment&nbsp;?</h2>
                  <p className={`${DS.LEAD_LIGHT} mt-6`}>Plans, métrés ou simple question&nbsp;: l'équipe PLIALU vous répond sous 48 h, avec vos contraintes de chantier en tête.</p>
                  <div className="flex flex-wrap gap-4 mt-10">
                    <button onClick={goContactForm} className={DS.BTN_PRIMARY}>Demander un devis</button>
                    <a href="tel:0478089370" className={DS.BTN_SECONDARY_LIGHT}>
                      <Phone aria-hidden="true" size={16} />
                      Appeler un expert
                    </a>
                  </div>
                </div>
                <div className="grid gap-3">
                  <div className="flex items-start gap-4 rounded-[20px] bg-white px-6 py-[22px]">
                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#F3F6F7] text-[#0E2A33]">
                      <Phone aria-hidden="true" size={18} />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-[#0E2A33]/60">Téléphone</p>
                      <p className="mt-1.5 text-base font-bold leading-snug text-[#0E2A33]"><a href="tel:0478089370">04 78 08 93 70</a></p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-[20px] bg-white px-6 py-[22px]">
                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#F3F6F7] text-[#0E2A33]">
                      <Mail aria-hidden="true" size={18} />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-[#0E2A33]/60">E-mail</p>
                      <p className="mt-1.5 text-base font-bold leading-snug text-[#0E2A33]"><a href="mailto:commercial@plialu.fr">commercial@plialu.fr</a></p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-[20px] bg-white px-6 py-[22px]">
                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#F3F6F7] text-[#0E2A33]">
                      <MapPin aria-hidden="true" size={18} />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-[#0E2A33]/60">Adresse</p>
                      <p className="mt-1.5 text-base font-bold leading-snug text-[#0E2A33]">Technoparc Saône Vallée Ouest, 150 rue Copernic, 01390 Civrieux</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-[20px] bg-white px-6 py-[22px]">
                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#F3F6F7] text-[#0E2A33]">
                      <Clock aria-hidden="true" size={18} />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-[#0E2A33]/60">Horaires</p>
                      <p className="mt-1.5 text-base font-bold leading-snug text-[#0E2A33]">Du lundi au jeudi de 7h30 à 16h30, le vendredi de 7h30 à 12h.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
  );
}
