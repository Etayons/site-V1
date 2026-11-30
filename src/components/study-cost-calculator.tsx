'use client';

import Link from 'next/link';
import { useState } from 'react';

/**
 * Calculateur « Combien vous coûtent vos heures d'études ? » de /services.
 * Ordre de grandeur, pas un devis : les hypothèses sont affichées sous le résultat.
 */
const WEEKS_PER_MONTH = 52 / 12;
/** Premier palier publié de la grille 2026 (BIM Revit), € HT / mois. */
const RELAIS_FROM_MONTHLY = 700;
/** Frais de gestion et d'équipement, € HT / an / Relais (contrat-cadre, art. 8.1.3). */
const MANAGEMENT_FEE_YEARLY = 490;
const RELAIS_MONTHLY = RELAIS_FROM_MONTHLY + MANAGEMENT_FEE_YEARLY / 12;

const euro = (n: number): string => `${Math.round(n).toLocaleString('fr-FR')} €`;

export function monthlyStudyCost(hoursPerWeek: number, hourValue: number): number {
  return hoursPerWeek * WEEKS_PER_MONTH * hourValue;
}

export function StudyCostCalculator() {
  const [hours, setHours] = useState(10);
  const [hourValue, setHourValue] = useState(80);
  const cost = monthlyStudyCost(hours, hourValue);
  const gap = cost - RELAIS_MONTHLY;

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 rounded-lg border border-white/10 bg-marine-deep p-7">
        <label htmlFor="calc-heures" className="flex justify-between gap-4 text-sm text-blue-gray">
          <span>Heures par semaine que vous passez sur les études</span>
          <output htmlFor="calc-heures" className="font-heading font-semibold text-white">
            {hours} h
          </output>
        </label>
        <input
          id="calc-heures"
          type="range"
          min={2}
          max={50}
          step={1}
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          className="mt-3 w-full accent-[oklch(var(--primary))]"
        />
        <label htmlFor="calc-valeur" className="mt-7 flex justify-between gap-4 text-sm text-blue-gray">
          <span>Ce que vaut une heure de votre temps</span>
          <output htmlFor="calc-valeur" className="font-heading font-semibold text-white">
            {hourValue} €
          </output>
        </label>
        <input
          id="calc-valeur"
          type="range"
          min={40}
          max={500}
          step={5}
          value={hourValue}
          onChange={(e) => setHourValue(Number(e.target.value))}
          className="mt-3 w-full accent-[oklch(var(--primary))]"
        />
        <p className="mt-5 text-xs leading-5 text-blue-gray">
          La valeur de votre heure : ce qu’elle rapporte quand vous la passez à vendre, piloter un chantier ou voir un
          client.
        </p>
      </div>

      <div aria-live="polite" className="min-w-0 rounded-lg border border-white/10 bg-marine-deep p-7">
        <p className="text-blue-gray">Votre temps d’études vous coûte chaque mois</p>
        <p className="mt-1 font-heading text-4xl font-bold text-gold sm:text-5xl">{euro(cost)}</p>
        <dl className="m-0 mt-6 text-sm">
          <div className="flex justify-between gap-4 border-b border-white/10 py-3">
            <dt className="text-blue-gray">Heures récupérées par mois</dt>
            <dd className="m-0 font-semibold text-white">{Math.round(hours * WEEKS_PER_MONTH)} h</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-white/10 py-3">
            <dt className="text-blue-gray">Un Relais, à partir de</dt>
            <dd className="m-0 font-semibold text-white">{euro(RELAIS_MONTHLY)} / mois</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-blue-gray">Écart mensuel</dt>
            <dd className="m-0 font-semibold text-white">{gap > 0 ? euro(gap) : '—'}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-5 text-blue-gray">
          Relais : premier palier publié, 700 € HT / mois (profil BIM), plus 490 € HT / an de frais de gestion,
          lissés sur 12 mois. Le prix dépend du métier et de l’expérience du profil. Ordre de grandeur, pas un devis.
        </p>
        <Link href="/contact" className="btns mt-6">
          Contactez-nous
        </Link>
      </div>
    </div>
  );
}
