import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import * as DS from '../components/ds/ds';
import ScrollCue from '../components/ScrollCue';
import { LeadText } from '../components/LeadText';
import AproposGains from '../components/AproposGains';
import FranceDotMap from '../../FranceDotMap';
import { ZoneSwatch } from '../components/ZoneSwatch';
import { SHOW_ZONE_KEY, ZONE_HIGHLIGHT, ZONE_ROWS } from '../data/zones';
import type { ZoneId } from '../data/zones';

export function AProposPage(props: {
  goContactForm: () => void;
  zone: ZoneId | null;
  setZone: React.Dispatch<React.SetStateAction<ZoneId | null>>;
  zonePin: React.RefObject<ZoneId | null>;
}) {
  const { goContactForm, zone, setZone, zonePin } = props;
  return (
        <div className="animate-fade-up">
          {/* 1. HERO SECTION (DARK) */}
          <section className={`relative bg-[#071318] ${DS.HERO_TOP} pb-20 overflow-hidden min-h-[100svh] flex flex-col`}>
            <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#0e2a33]/40 to-[#071318]"></div>
            <div className="relative z-10 flex-1 flex flex-col max-w-7xl mx-auto px-6 w-full">
              <div className="max-w-6xl">
                <div className="mb-16">
                <span className={`block mb-4 ${DS.EYEBROW_DARK}`}>
                  NOTRE IDENTITÉ INDUSTRIELLE
                </span>
                <h1 className={`${DS.H1} text-white`}>
                  PLIALU, entreprise de<br className="max-md:hidden" />
                  pliage et thermolaquage <span className="whitespace-nowrap">près de Lyon</span>
                </h1>
                <LeadText tone="dark" className={`${DS.LEAD_DARK} mt-6`} lead="PLIALU est une entreprise de pliage et thermolaquage près de Lyon, installée à Civrieux (Ain)." rest=" Son usine plie et laque sur mesure la tôle aluminium et acier des professionnels de l'enveloppe du bâtiment en Auvergne-Rhône-Alpes, de la transformation industrielle à la fabrication de pièces métalliques." />
                </div>
                <button type="button" onClick={goContactForm} className={DS.BTN_PRIMARY}>
                  Demander un devis
                </button>
              </div>
            </div>
            <ScrollCue tone="dark" />
          </section>

          {/* 2. POSITIONNEMENT (LIGHT) - MACHINED PERFECTION V2 (FIXED BACKGROUND) */}
          <section id="a-propos-contenu" className="bg-white py-16 md:py-32">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[72px] items-center">
                <div>
                  <p className={`${DS.EYEBROW_LIGHT} mb-4`}>Notre ADN</p>
                  <h2 className={`${DS.H2} text-[#0E2A33]`}>Pliage et thermolaquage près de Lyon</h2>
                  <LeadText tone="light" className={`${DS.LEAD_LIGHT} mt-6`} lead={"PLIALU fabrique depuis 20 ans les pièces métalliques de l'enveloppe du bâtiment\u00A0: cassettes, bardages, précadres, profilés ITE, couvertines et habillages de façade."} rest=" Son usine intégrée de 7 000 m² près de Lyon réunit le déroulage, le pliage jusqu'à 4 m et le thermolaquage certifié Qualicoat. Pièces standard et sur mesure, pour les façadiers, architectes et bureaux d'études." />
                  <p className={`${DS.LEAD_LIGHT} mt-5`}>Nos équipes interviennent à chaque étape&nbsp;: lecture de plans, conseil matière, optimisation des tolérances, respect des délais.</p>
                  <button onClick={goContactForm} className={`${DS.BTN_PRIMARY} mt-10`}>
                    Échanger sur votre projet
                    <ArrowRight aria-hidden="true" size={16} />
                  </button>
                </div>
                <img
                  src="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1200/v1797589099/plialu.exterieur_lo6hr3.webp"
                  srcSet="https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_800/v1797589099/plialu.exterieur_lo6hr3.webp 800w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1200/v1797589099/plialu.exterieur_lo6hr3.webp 1200w, https://res.cloudinary.com/dyiup6v5x/image/upload/f_auto,q_auto,c_limit,w_1600/v1797589099/plialu.exterieur_lo6hr3.webp 1600w"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  width={1800}
                  height={1200}
                  className="w-full aspect-[4/3] object-cover rounded-[20px]"
                  alt="Usine intégrée PLIALU à Civrieux, près de Lyon : bâtiments du déroulage, du pliage et du thermolaquage"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          <AproposGains />

          <section
            id="infinimetal"
            className="bg-white py-16 md:py-32 border-t border-[#0E2A33]/[0.12] scroll-mt-24"
          >
            <div className="max-w-7xl mx-auto px-6">
              <div className="relative flex items-center justify-between">
                <div className="md:pr-72">
                  <p className={`mb-4 ${DS.EYEBROW_LIGHT}`}>
                    THERMOLAQUAGE
                  </p>
                  <h2 className={`${DS.H2} text-[#0E2A33]`}>
                    Infinimetal, le thermolaquage Qualicoat de PLIALU
                  </h2>
                </div>
                <img
                  src="https://res.cloudinary.com/dyiup6v5x/image/upload/v1780588809/infini_noir_f4v6lv.png"
                  alt="Logo Infinimetal"
                  className="pointer-events-none absolute right-0 top-1/2 w-32 h-32 -translate-y-1/2 object-contain md:w-64 md:h-64"
                />
              </div>
              <div className="md:pr-72">
              <LeadText tone="light" className={`${DS.LEAD_LIGHT} mt-6`} lead={"Infinimetal est la marque de thermolaquage de PLIALU\u00A0: notre usine de laquage certifiée Qualicoat, près de Lyon, en Auvergne-Rhône-Alpes."} rest={" Elle dispose de deux lignes complémentaires\u00A0: une ligne à plat pour laquer les tôles avant pliage, et une ligne verticale dédiée au laquage des pièces après pliage ou assemblage."} />
              <LeadText tone="light" className="mt-5 max-w-2xl text-base leading-[1.65] text-[#0E2A33]/75 md:text-lg" lead="Nos commandes sont laquées en interne, avant ou après pliage." rest={" Le label Qualicoat, référentiel européen du thermolaquage de l'aluminium en architecture, encadre nos deux lignes\u00A0: préparation de surface, épaisseur de poudre et contrôles, avec traçabilité de process. Il ne concerne que l'aluminium. L'acier peut aussi être laqué chez Infinimetal, sans cette certification."} />
              </div>
              <Link
                to="/solutions"
                className={`${DS.BTN_PRIMARY} mt-10`}
              >
                Découvrir le Catalogue RAL
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12H19M19 12L13 6M19 12L13 18"/></svg>
              </Link>
            </div>
          </section>

          <section className="relative selection-brand py-16 md:py-32" style={{ background: 'linear-gradient(to bottom, #0b1e26 0%, #071318 100%)' }}>
            <div className="mx-auto max-w-7xl px-6">
              <div className="h-px bg-white/10" />
              <p className="sr-only">PLIALU, entreprise de pliage et thermolaquage près de Lyon, intervient sur toute la France, Corse comprise, ainsi qu'en Belgique et en Suisse.</p>
              <div className="grid items-start gap-10 pb-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
                <h2 className={`${DS.H2} text-white [text-wrap:balance] lg:col-start-1 lg:row-start-1`}>
                  Des chantiers partout en France
                </h2>
                <FranceDotMap className="mx-auto w-full max-w-[640px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:-mr-[2.8%]" highlight={ZONE_HIGHLIGHT ? zone : null} />
                {SHOW_ZONE_KEY && (
                  <ul className="divide-y divide-white/10 border-y border-white/10 lg:col-start-1 lg:row-start-2 lg:self-end">
                    {ZONE_ROWS.map((row) => (
                      <li key={row.kind} className={ZONE_HIGHLIGHT ? undefined : 'flex items-center gap-4 py-4'}>
                        {ZONE_HIGHLIGHT ? (
                          <button
                            type="button"
                            className="flex w-full items-center gap-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E2FD48]"
                            onMouseEnter={() => setZone(row.kind)}
                            onMouseLeave={() => setZone(zonePin.current)}
                            onFocus={() => setZone(row.kind)}
                            onBlur={() => setZone(zonePin.current)}
                            onClick={() => {
                              zonePin.current = zonePin.current === row.kind ? null : row.kind;
                              setZone(zonePin.current);
                            }}
                          >
                            <ZoneSwatch kind={row.kind} />
                            <div>
                              <div className="text-base font-semibold text-white">{row.name}</div>
                              <div className="text-sm text-white/50">{row.detail}</div>
                            </div>
                          </button>
                        ) : (
                          <>
                            <ZoneSwatch kind={row.kind} />
                            <div>
                              <div className="text-base font-semibold text-white">{row.name}</div>
                              <div className="text-sm text-white/50">{row.detail}</div>
                            </div>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
          <section className="py-16 md:py-24 bg-[#071318] text-center">
            <div className="max-w-3xl mx-auto px-6">
              <div className="mb-16">
              <h2 className={`${DS.H2} text-white`}>Et si PLIALU devenait votre partenaire&nbsp;?</h2>
              <p className={`${DS.LEAD_DARK} mt-6 mx-auto`}>Envoyez vos plans&nbsp;: nos équipes techniques vous répondent sous 48 h.</p>
              </div>
              <button onClick={goContactForm} className={DS.BTN_PRIMARY}>
                Soumettre un projet
              </button>
            </div>
          </section>
        </div>
  );
}
