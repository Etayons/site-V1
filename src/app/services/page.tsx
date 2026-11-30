import type { Metadata } from 'next';
import Link from 'next/link';
import { EyebrowBadge } from '@/components/eyebrow-badge';
import FaqAccordion from '@/components/faq-accordion';
import {
  ContactCta,
  MetierGrid,
  SituationPicker,
  SituationProvider,
  StickyCta,
} from '@/components/services-situation';
import { StudyCostCalculator } from '@/components/study-cost-calculator';
import { servicesFaqItems } from '@/data/faq';
import { pageOpenGraph } from '@/lib/metadata';

/**
 * Page Prestations : situation → métier → garde la main → exclusivité → calcul
 * → démarrage → conditions → questions → action. Conception et décisions :
 * ETAYONS/03_refonte-prestations/REFONTE-PRESTATIONS.md (§ 4 et § 6).
 */
export const metadata: Metadata = {
  title: 'Prestations : études de prix, métrés, BIM, structure',
  description:
    'Ajoutez la capacité qui manque à votre entreprise du bâtiment ou à votre bureau d’études, sans embaucher : études de prix et métrés, économiste, dessin, BIM Revit, structure béton armé, VRD. Période test de 3 mois.',
  alternates: { canonical: 'https://etayons.fr/services' },
  openGraph: pageOpenGraph('/services'),
};

const HERO_ID = 'prestations-hero';

const preuves = [
  ['3 semaines', 'de la fiche de mission au 1er jour'],
  ['3 mois', 'de période test'],
  ['30 jours', 'pour remplacer un profil qui ne convient pas'],
  ['1 seul client', 'votre Relais ne travaille que pour vous'],
];

const vousGardez = [
  'Les priorités et la direction technique.',
  'Le prix final, la marge et la signature.',
  'La relecture et la validation des livrables.',
  'Vos outils, vos méthodes, vos licences.',
];

const etayonsGere = [
  'L’emploi : contrat de travail et administratif du Relais.',
  'L’équipement du poste de travail.',
  'L’encadrement RH au quotidien.',
  'Le remplacement sous 30 jours si le profil ne convient pas pendant la période test.',
];

const comparaison = [
  ['Plusieurs clients, parfois les vôtres', 'Un seul client : vous'],
  ['Ses méthodes, ses gabarits', 'Vos méthodes, vos gabarits'],
  ['Livre un dossier, puis repart', 'Reste et apprend vos projets'],
  ['Confidentialité au cas par cas', 'NDA signé dès le départ'],
];

/** Mêmes étapes et mêmes délais que sur les pages de détail (contrat-cadre). */
const steps = [
  { title: 'Cadrage', text: '30 minutes sur vos projets, vos logiciels et le niveau attendu.' },
  { title: 'Sélection', text: 'Nous présentons des profils testés sur votre métier, avec le résultat de leur test technique.' },
  { title: 'Entretien', text: 'Vous rencontrez le ou les candidats en visioconférence et vous choisissez.' },
  { title: 'Démarrage', text: 'Environ 3 semaines après la fiche de mission, poste équipé, sur vos horaires.' },
];

const conditions = [
  ['Période test', '3 mois. Si le profil ne convient pas, remplacement sous 30 jours.'],
  ['Engagement', '6 mois par Relais, renouvelable.'],
  ['Frais de gestion', '490 € HT par an et par Relais.'],
  ['Confidentialité', 'Engagement contractuel pendant la mission et 3 ans après. Les travaux vous appartiennent.'],
];

const apresClic = [
  ['1. Vous décrivez le besoin', 'Métier, logiciels, volume. 2 minutes.'],
  ['2. On vous rappelle', 'Sous 1 jour ouvré, par l’équipe Etayons.'],
  ['3. Vous décidez', 'Rien n’est signé avant l’entretien avec le candidat.'],
];

export default function ServicesPage() {
  return (
    <SituationProvider>
      {/* 1. « C'est pour moi ? » */}
      <section
        id={HERO_ID}
        className="gridbg relative flex flex-col justify-center bg-marine pb-16 pt-32 text-white lg:min-h-[100svh]"
      >
        <div className="wrap">
          <EyebrowBadge>Prestations · Entreprises du bâtiment et bureaux d’études</EyebrowBadge>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight sm:text-5xl">
            Votre plan de charge déborde. <span className="text-gold">Ajoutez la capacité qui manque,</span> sans
            embaucher.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-gray">
            Un Relais Etayons rejoint votre équipe pour chiffrer, métrer, dessiner ou modéliser. Il travaille dans vos
            outils, sur vos horaires. Vous gardez la direction technique et la signature.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#situations" className="btns">
              Trouver le bon profil
            </Link>
            <Link href="#calcul" className="btnp">
              Comparer à mon temps
            </Link>
          </div>
          <dl className="m-0 mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 lg:grid-cols-4">
            {preuves.map(([chiffre, texte]) => (
              <div key={chiffre} className="min-w-0">
                <dt className="font-heading text-xl font-semibold text-gold">{chiffre}</dt>
                <dd className="m-0 mt-1 text-sm text-blue-gray">{texte}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hair absolute bottom-0 left-0 right-0" />
      </section>

      {/* 2. « Ils comprennent mon problème ? » */}
      <section id="situations" className="scroll-mt-28 py-16 sm:py-20">
        <div className="wrap">
          <div className="eyb">Votre situation</div>
          <h2 className="mt-3 text-2xl font-semibold text-marine sm:text-3xl">Qu’est-ce qui vous amène ?</h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Choisissez ce qui vous ressemble. Nous mettons en avant les profils qui y répondent.
          </p>
          <SituationPicker />
        </div>
      </section>

      {/* 3. « Ils font mon métier ? » */}
      <section id="metiers" className="scroll-mt-28 pb-16 sm:pb-20">
        <div className="wrap">
          <div className="eyb">Les métiers</div>
          <h2 className="mt-3 text-2xl font-semibold text-marine sm:text-3xl">Ce que vous pouvez confier</h2>
          <MetierGrid />
        </div>
      </section>

      {/* 4. « Je perds le contrôle ? » */}
      <section className="bg-marine py-16 text-white sm:py-20">
        <div className="wrap">
          <div className="eyb text-gold">Organisation</div>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold sm:text-3xl">Gardez la signature. Lâchez les heures.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-blue-gray">
            Déléguer la production, ce n’est pas déléguer la maîtrise. Votre Relais est salarié d’Etayons et travaille à
            distance depuis Madagascar, sous votre direction technique.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="min-w-0 rounded-lg bg-white p-7 text-marine">
              <h3 className="text-lg font-semibold">Vous gardez</h3>
              <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-6 text-muted">
                {vousGardez.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 rounded-lg border border-white/10 bg-marine-deep p-7">
              <h3 className="text-lg font-semibold">Etayons s’occupe de</h3>
              <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-6 text-blue-gray">
                {etayonsGere.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. « Il va démarcher mon client ? » */}
      <section className="py-16 sm:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0">
            <div className="eyb">Exclusivité</div>
            <h2 className="mt-3 text-2xl font-semibold text-marine sm:text-3xl">Votre Relais n’a qu’un client : vous.</h2>
            <p className="mt-4 leading-7 text-muted">
              Le bureau d’études qui vous aide à 15 km a ses propres clients. Il peut un jour répondre face à vous. Un
              Relais Etayons travaille sous votre nom, dans vos outils, pour vous seul.
            </p>
          </div>
          <table className="w-full min-w-0 overflow-hidden rounded-lg border border-line bg-white text-sm">
            <caption className="sr-only">Comparaison entre un bureau d’études sous-traitant et un Relais Etayons</caption>
            <thead>
              <tr className="text-left">
                <th scope="col" className="eyb p-4 text-[0.62rem]">
                  BE sous-traitant
                </th>
                <th scope="col" className="eyb border-l border-line bg-[#fbf7ee] p-4 text-[0.62rem]">
                  Relais Etayons
                </th>
              </tr>
            </thead>
            <tbody>
              {comparaison.map(([be, relais]) => (
                <tr key={be} className="border-t border-line">
                  <td className="p-4 text-muted">{be}</td>
                  <td className="border-l border-line bg-[#fbf7ee] p-4 font-medium text-marine">{relais}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. « Combien, par rapport à aujourd'hui ? » */}
      <section id="calcul" className="scroll-mt-28 bg-marine py-16 text-white sm:py-20">
        <div className="wrap">
          <div className="eyb text-gold">Le calcul</div>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold sm:text-3xl">Combien vous coûtent vos heures d’études ?</h2>
          <p className="mt-4 max-w-2xl leading-7 text-blue-gray">
            Dans une entreprise du bâtiment sans poste dédié, ce sont souvent les heures du dirigeant qui passent dans
            les études. Le collaborateur le plus cher fait le travail que personne n’a pu embaucher.
          </p>
          <StudyCostCalculator />
        </div>
      </section>

      {/* 7. « Combien de temps ? » */}
      <section className="py-16 sm:py-20">
        <div className="wrap">
          <div className="eyb">Démarrage</div>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold text-marine sm:text-3xl">
            De votre besoin au premier jour travaillé
          </h2>
          <ol className="m-0 mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="min-w-0 rounded-lg border border-line bg-white p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-gold font-semibold text-marine">
                  {i + 1}
                </span>
                <div className="mt-4 font-semibold text-marine">{step.title}</div>
                <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. « Quel engagement ? » */}
      <section id="conditions" className="scroll-mt-28 bg-marine py-16 text-white sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="min-w-0">
            <div className="eyb text-gold">Conditions</div>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Les règles du jeu, dès le départ</h2>
            <p className="mt-4 leading-7 text-blue-gray">
              Tout figure dans le contrat-cadre et l’accord d’application de chaque Relais. Le prix dépend du métier,
              du diplôme et de l’expérience du profil.
            </p>
          </div>
          <dl className="m-0 grid min-w-0 gap-4 text-sm">
            {conditions.map(([dt, dd]) => (
              <div key={dt} className="border-b border-white/10 pb-4">
                <dt className="eyb text-[0.62rem] text-gold">{dt}</dt>
                <dd className="m-0 mt-1 text-white/85">{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 9. « Et si… ? » */}
      <section className="py-16 sm:py-20">
        <div className="wrap max-w-3xl">
          <div className="eyb">Vos questions</div>
          <h2 className="mt-3 text-2xl font-semibold text-marine sm:text-3xl">Ce qu’on nous demande avant de signer</h2>
          <FaqAccordion items={servicesFaqItems} />
        </div>
      </section>

      {/* 10. « Je fais quoi maintenant ? » */}
      <section id="cadrage" className="scroll-mt-28 bg-marine py-16 text-center text-white sm:py-20">
        <div className="wrap">
          <div className="eyb text-gold">Premier pas</div>
          <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-semibold sm:text-3xl">
            30 minutes pour savoir si un Relais vous aide
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-gray">
            Sans engagement. Vous repartez avec un profil type, un prix et une date de démarrage possible.
          </p>
          <div className="mt-8">
            <ContactCta className="btns">Réserver mon cadrage de 30 minutes</ContactCta>
          </div>
          <p className="mt-4 text-sm text-blue-gray">
            ou écrivez-nous :{' '}
            <a href="mailto:contact@etayons.fr" className="text-gold underline">
              contact@etayons.fr
            </a>
          </p>
          <ol className="mx-auto mt-10 grid max-w-4xl list-none gap-4 p-0 text-left md:grid-cols-3">
            {apresClic.map(([titre, texte]) => (
              <li key={titre} className="min-w-0 rounded-lg border border-white/10 bg-white/5 p-5 text-sm">
                <div className="font-semibold text-white">{titre}</div>
                <p className="mt-1 leading-6 text-blue-gray">{texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <StickyCta heroId={HERO_ID} />
    </SituationProvider>
  );
}
