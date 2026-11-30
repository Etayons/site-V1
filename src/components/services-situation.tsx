'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { isSituation, metiersCartes, type Situation } from '@/data/services';

/**
 * Situation choisie sur /services (« Qu'est-ce qui vous amène ? »).
 * Partagée par les cartes, le CTA final et le CTA collant mobile, et reflétée
 * dans l'URL (?situation=) pour que le lien reste partageable et que le
 * formulaire de contact sache d'où vient la demande.
 */
const SituationContext = createContext<{
  situation: Situation | null;
  choisir: (s: Situation) => void;
}>({ situation: null, choisir: () => {} });

export function SituationProvider({ children }: { children: ReactNode }) {
  const [situation, setSituation] = useState<Situation | null>(null);

  // La page reste statique : l'URL n'est lue qu'après hydratation.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('situation');
    if (isSituation(param)) setSituation(param);
  }, []);

  function choisir(s: Situation) {
    setSituation(s);
    const url = new URL(window.location.href);
    url.searchParams.set('situation', s);
    window.history.replaceState(null, '', url);
  }

  return <SituationContext.Provider value={{ situation, choisir }}>{children}</SituationContext.Provider>;
}

/** Lien vers /contact qui transporte le métier et la situation choisie. */
export function contactHref(situation: Situation | null, service?: string): string {
  const params = new URLSearchParams();
  if (service) params.set('service', service);
  if (situation) params.set('situation', situation);
  const query = params.toString();
  return query ? `/contact?${query}` : '/contact';
}

const SITUATIONS: { key: Situation; tag: string; titre: string; texte: string; reponse: string }[] = [
  {
    key: 'appel-offres',
    tag: 'Pic de charge',
    titre: 'Un appel d’offres à rendre, personne pour le chiffrer.',
    texte: 'Le DCE est arrivé, la remise approche, et vous êtes déjà sous l’eau.',
    reponse:
      'Pour absorber un pic d’appels d’offres : un Relais en études de prix et métrés prend en charge les quantitatifs et la DPGF. Vous gardez le prix final.',
  },
  {
    key: 'poste-vacant',
    tag: 'Recrutement',
    titre: 'Un poste ouvert depuis des mois, sans candidat qui tienne.',
    texte: 'L’annonce est en ligne. Votre plan de charge, lui, n’a pas attendu.',
    reponse:
      'Pour couvrir un poste vacant : le Relais démarre environ 3 semaines après la fiche de mission, sans coût de recrutement. Vous le choisissez en entretien.',
  },
  {
    key: 'dirigeant',
    tag: 'Dirigeant',
    titre: 'C’est vous qui faites les études, le soir.',
    texte: 'Tout remonte à vous. Le chiffrage est dans votre tête, et vos journées sont déjà pleines.',
    reponse:
      'Pour sortir des études le soir : confiez le métré et le chiffrage de base, gardez l’analyse et la décision.',
  },
];

export function SituationPicker() {
  const { situation, choisir } = useContext(SituationContext);
  const active = SITUATIONS.find((s) => s.key === situation);

  return (
    <>
      <div role="group" aria-label="Choisir votre situation" className="mt-10 grid gap-4 lg:grid-cols-3">
        {SITUATIONS.map((s) => {
          const isActive = s.key === situation;
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => choisir(s.key)}
              className={`min-w-0 cursor-pointer rounded-lg border-2 bg-white p-6 text-left transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                isActive ? 'border-gold-dark shadow-gold-soft' : 'border-line'
              }`}
            >
              <span className="eyb text-[0.62rem]">{s.tag}</span>
              <span className="mt-3 block font-heading text-lg font-semibold leading-snug text-marine">{s.titre}</span>
              <span className="mt-2 block text-sm leading-6 text-muted">{s.texte}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className={active ? 'mt-6 rounded-r border-l-[3px] border-gold-dark bg-white p-5 leading-7 text-marine' : 'sr-only'}>
        {active?.reponse ?? ''}
      </p>
    </>
  );
}

export function MetierGrid() {
  const { situation } = useContext(SituationContext);

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {metiersCartes.map((m) => {
        const isMatch = situation !== null && m.situations.includes(situation);
        const isDimmed = situation !== null && !isMatch;
        const href = m.hasPage
          ? `/services/${m.slug}${situation ? `?situation=${situation}` : ''}`
          : contactHref(situation, m.slug);
        return (
          <article
            key={m.slug}
            className={`flex min-w-0 flex-col rounded-lg border bg-white p-7 transition-[opacity,border-color] duration-200 ${
              isMatch ? 'border-gold-dark' : 'border-line'
            } ${isDimmed ? 'opacity-50' : ''}`}
          >
            {m.cible && (
              <span className="mb-4 self-start rounded-full bg-marine px-3 py-1 text-xs font-semibold text-gold">
                {m.cible}
              </span>
            )}
            <h3 className="text-xl font-semibold text-marine">{m.menuLabel}</h3>
            <div className="eyb mt-2 text-[0.62rem]">{m.prixDepuis}</div>
            <ul className="mt-4 grid list-disc gap-1.5 pl-5 text-sm leading-6 text-muted">
              {m.confie.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-3 text-xs leading-5 text-muted">{m.logiciels.join(' · ')}</p>
            <Link href={href} className="mt-5 text-sm font-semibold text-gold-onlight hover:underline">
              {m.hasPage ? 'Voir la prestation →' : 'Chiffrer mon besoin →'}
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export function ContactCta({ className, children }: { className: string; children: ReactNode }) {
  const { situation } = useContext(SituationContext);
  return (
    <Link href={contactHref(situation)} className={className}>
      {children}
    </Link>
  );
}

/** Clé du contexte du catalogue AO (AD-20) : quand l'îlot « Reprendre » est visible, il occupe le bas d'écran. */
const CLE_CONTEXTE_CATALOGUE = 'etayons-ao-contexte';

/**
 * CTA collant en bas d'écran, sur mobile, une fois le hero dépassé.
 * Jamais affiché en même temps que l'îlot « Reprendre » du catalogue
 * (décision du 30/11/2026, REFONTE-PRESTATIONS § 6, A5).
 */
export function StickyCta({ heroId }: { heroId: string }) {
  const { situation } = useContext(SituationContext);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.localStorage.getItem(CLE_CONTEXTE_CATALOGUE)) return;
    const hero = document.getElementById(heroId);
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroId]);

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed inset-x-0 bottom-0 z-30 flex justify-center border-t border-white/10 bg-marine-deep px-4 py-3 transition-transform duration-300 motion-reduce:transition-none lg:hidden ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <Link href={contactHref(situation)} tabIndex={isVisible ? 0 : -1} className="btns w-full max-w-sm justify-center">
        Réserver 30 min de cadrage
      </Link>
    </div>
  );
}
