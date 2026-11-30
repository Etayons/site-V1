/**
 * Prestations commerciales (pages /services/...).
 *
 * À ne pas confondre avec `jobs.ts`, qui décrit les fiches de poste du
 * recrutement. Ici, on s'adresse aux bureaux d'études qui cherchent un renfort.
 *
 * Toutes les conditions reprennent le contrat-cadre Etayons :
 * période test de 3 mois (art. 5.3), engagement de 6 mois par accord
 * d'application (art. 4), grille tarifaire 2026 (art. 8.1.1), frais de gestion
 * de 490 € HT par an et par Relais (art. 8.1.3). Le contrôle technique des
 * livrables reste au client (art. 7.3) : ne jamais promettre de « validation »
 * des livrables par Etayons.
 */

/** Situations d'entrée de la page /services (paramètre ?situation=). */
export const situations = ['appel-offres', 'poste-vacant', 'dirigeant'] as const;
export type Situation = (typeof situations)[number];

export function isSituation(value: string | null | undefined): value is Situation {
  return situations.includes(value as Situation);
}

export interface Service {
  slug: string;
  /** Valeur transmise au formulaire de contact (?service=) et au tracking. */
  formValue: string;
  menuLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Situations typiques où le client fait appel à un Relais. */
  besoins: string[];
  livrables: { title: string; items: string[] }[];
  logiciels: string[];
  /** Ce qui est demandé au client pour démarrer. */
  entrees: string[];
  prixDepuis: string;
  prixDetail: string;
  /** Fiche de poste correspondante, pour le lien « profils recherchés ». */
  jobSlug: string;
  /** Intitulé du profil, pour « Vous êtes … et souhaitez nous rejoindre ? ». */
  profilCandidat: string;
  /** Résumé de la carte sur /services : ce que le client confie au Relais. */
  confie: string[];
  /** Situations de /services où ce métier est mis en avant. */
  situations: Situation[];
  /** Articles du blog liés, par slug. */
  articles: string[];
}

export const services: Service[] = [
  {
    slug: 'etudes-de-prix',
    formValue: 'Études de prix et métrés',
    menuLabel: 'Études de prix et métrés',
    title: 'Un chargé d’études de prix dédié à votre entreprise',
    metaTitle: 'Renfort études de prix et métrés gros œuvre et TCE',
    metaDescription:
      'Un chargé d’études de prix francophone, dédié à votre entreprise de gros œuvre ou TCE : analyse du DCE, métrés, DPGF, déboursés secs, consultation des sous-traitants. Vous gardez le prix final. Période test de 3 mois.',
    intro:
      'Un appel d’offres à rendre et personne pour le chiffrer ? Un Relais Etayons analyse le DCE, réalise les métrés et prépare votre DPGF, dans vos outils et avec vos prix. Vous gardez l’analyse, le prix final et la signature.',
    besoins: [
      'Un DCE de plusieurs centaines de pages est arrivé et la date limite approche.',
      'C’est vous qui chiffrez, le soir, après vos journées de chantier.',
      'Vous renoncez à des appels d’offres faute de temps pour les chiffrer.',
      'Un poste de chargé d’études de prix est ouvert depuis des mois sans candidat convaincant.',
    ],
    livrables: [
      {
        title: 'Analyse et métrés',
        items: [
          'Lecture du DCE : exigences techniques, administratives et commerciales.',
          'Métrés et quantitatifs gros œuvre et tous corps d’état, à partir des plans et des pièces écrites.',
          'Relevé des incohérences entre plans, CCTP et DPGF, signalées avant la remise.',
        ],
      },
      {
        title: 'Chiffrage',
        items: [
          'Déboursés secs et sous-détails de prix, avec votre bibliothèque de prix et vos coefficients.',
          'Consultation des fournisseurs et des sous-traitants, comparaison des offres reçues.',
          'Ratios par ouvrage pour contrôler la cohérence du chiffrage.',
        ],
      },
      {
        title: 'Dossier de réponse',
        items: [
          'DPGF, DQE ou BPU remplis, prêts pour votre relecture.',
          'Devis détaillé et éléments du mémoire technique et du planning prévisionnel.',
          'Mise à jour de vos bases de prix et de vos gabarits au fil des dossiers.',
        ],
      },
    ],
    logiciels: ['Excel', 'Attic+', 'Batigest', 'QuoterPlan', 'AutoCAD (lecture de plans)', 'Revit (lecture de maquette)'],
    entrees: [
      'Le DCE et le calendrier de remise.',
      'Votre bibliothèque de prix, vos coefficients et vos sous-détails types.',
      'Les accès à votre logiciel de chiffrage et à vos licences.',
      'Un interlocuteur qui fixe les priorités, arrête le prix final et signe l’offre.',
    ],
    prixDepuis: 'Sur devis',
    prixDetail:
      'Selon le diplôme et l’expérience du profil, sur la base de 140 heures par mois. Frais de gestion et d’équipement : 490 € HT par an.',
    jobSlug: 'responsable-etudes-prix',
    profilCandidat: 'chargé d’études de prix',
    confie: [
      'Métrés et quantitatifs à partir du DCE',
      'DPGF, déboursés secs et sous-détails de prix',
      'Consultation des fournisseurs et des sous-traitants',
    ],
    situations: ['appel-offres', 'dirigeant', 'poste-vacant'],
    articles: ['liberer-dirigeant-etudes-de-prix-pme-btp', 'remplir-dpgf-sans-erreur'],
  },
  {
    slug: 'bim-revit',
    formValue: 'BIM / Revit',
    menuLabel: 'Modélisation BIM / Revit',
    title: 'Un modeleur BIM Revit dédié à votre équipe',
    metaTitle: 'Renfort BIM Revit pour bureau d’études',
    metaDescription:
      'Un modeleur BIM Revit francophone, dédié à votre bureau d’études : maquettes LOD 200 à 400, plans de production, synthèse Navisworks. Période test de 3 mois, démarrage en 3 semaines.',
    intro:
      'Votre maquette prend du retard et le recrutement d’un modeleur Revit s’éternise. Un Relais Etayons rejoint votre équipe, travaille dans votre environnement et applique votre convention BIM, sur vos horaires.',
    besoins: [
      'Un rendu APD, PRO ou EXE approche et la maquette n’est pas à jour.',
      'Votre BIM Manager passe son temps à modéliser au lieu de coordonner.',
      'Vous devez passer des plans 2D DWG à une maquette Revit exploitable.',
      'Un poste de modeleur est ouvert depuis des semaines sans candidat convaincant.',
    ],
    livrables: [
      {
        title: 'Modélisation',
        items: [
          'Maquettes structure, architecture ou MEP sous Revit, à partir de vos plans, DWG et notes de calcul.',
          'Niveaux de développement LOD 200 à 400, selon le cahier des charges BIM du projet.',
          'Familles Revit et gabarits adaptés à vos standards.',
        ],
      },
      {
        title: 'Production',
        items: [
          'Plans de coffrage, d’armatures ou d’exécution extraits de la maquette.',
          'Nomenclatures et extractions de quantitatifs.',
          'Exports IFC et DWG pour vos partenaires.',
        ],
      },
      {
        title: 'Coordination',
        items: [
          'Détection de clashs sous Navisworks et remontée des incohérences.',
          'Mise à jour de la maquette au fil des révisions, avec gestion des versions.',
          'Participation à vos réunions de coordination BIM en visioconférence.',
        ],
      },
    ],
    logiciels: ['Revit', 'Navisworks', 'AutoCAD', 'Tekla Structures (selon profil)', 'ACC / BIM 360', 'Trimble Connect'],
    entrees: [
      'Votre convention BIM ou, à défaut, vos règles de nommage et de LOD.',
      'Vos gabarits et familles Revit.',
      'Les accès à votre environnement commun de données et vos licences métier.',
      'Un interlocuteur désigné qui fixe les priorités et valide les livrables.',
    ],
    prixDepuis: 'À partir de 700 € HT / mois',
    prixDetail:
      'Selon le diplôme et l’expérience du profil, sur la base de 140 heures par mois. Frais de gestion et d’équipement : 490 € HT par an.',
    jobSlug: 'bim-modeleur',
    profilCandidat: 'modeleur BIM',
    confie: [
      'Maquettes LOD 200 à 400 selon votre convention',
      'Plans de production, nomenclatures, exports IFC',
      'Détection de clashs sous Navisworks',
    ],
    situations: ['poste-vacant', 'appel-offres'],
    articles: ['bim-niveau-2-conventions-licences', 'rgpd-confidentialite-relais-dedie'],
  },
  {
    slug: 'structure-beton-arme',
    formValue: 'Structure béton armé',
    menuLabel: 'Structure béton armé',
    title: 'Un ingénieur structure béton armé dédié à votre équipe',
    metaTitle: 'Renfort ingénieur structure béton armé',
    metaDescription:
      'Un ingénieur structure béton armé francophone, dédié à votre bureau d’études : notes de calcul aux Eurocodes, plans de coffrage et d’armatures. Période test de 3 mois, démarrage en 3 semaines.',
    intro:
      'Les notes de calcul s’accumulent et vos ingénieurs ne suivent plus. Un Relais Etayons rejoint votre bureau d’études structure, calcule selon les Eurocodes et produit vos plans, sous votre direction technique.',
    besoins: [
      'Plusieurs projets arrivent en même temps en phase PRO ou EXE.',
      'Vos ingénieurs seniors passent trop de temps sur la production de plans.',
      'Vous refusez des affaires faute de capacité de calcul.',
      'Un poste d’ingénieur structure reste ouvert depuis plusieurs mois.',
    ],
    livrables: [
      {
        title: 'Calcul',
        items: [
          'Modélisation et dimensionnement des éléments en béton armé : dalles, poutres, poteaux, voiles, fondations, escaliers.',
          'Calculs selon les Eurocodes 0, 1 et 2 et leurs annexes nationales françaises.',
          'Prise en compte des hypothèses géotechniques transmises (missions G2, G3).',
        ],
      },
      {
        title: 'Production',
        items: [
          'Notes de calcul rédigées en français, avec hypothèses explicites.',
          'Plans de coffrage et d’armatures, nomenclatures d’aciers.',
          'Vérification de la cohérence avec les plans d’architecte et des autres lots.',
        ],
      },
      {
        title: 'Coordination',
        items: [
          'Participation à vos revues de conception en visioconférence.',
          'Intégration des remarques du contrôleur technique et du bureau de contrôle.',
        ],
      },
    ],
    logiciels: ['Robot Structural Analysis', 'SCIA Engineer', 'Advance Design', 'AutoCAD', 'Revit Structure'],
    entrees: [
      'Les plans d’architecte, le rapport géotechnique et les hypothèses du projet.',
      'Vos modèles de notes de calcul et vos cartouches.',
      'Vos licences de calcul et de dessin.',
      'Un ingénieur référent qui fixe les priorités, relit et signe les livrables.',
    ],
    prixDepuis: 'À partir de 1 500 € HT / mois',
    prixDetail:
      'Pour un ingénieur junior, sur la base de 140 heures par mois ; profils confirmés et seniors selon la grille. Frais de gestion et d’équipement : 490 € HT par an.',
    jobSlug: 'structure-ba',
    profilCandidat: 'ingénieur structure',
    confie: [
      'Notes de calcul selon les Eurocodes',
      'Plans de coffrage et d’armatures',
      'Relus et signés par vos ingénieurs',
    ],
    situations: ['poste-vacant', 'appel-offres'],
    articles: ['eurocodes-madagascar-double-competence', 'penurie-dessinateurs-projeteurs-cout-recrutement'],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/**
 * Carte d'un métier sur /services. Les métiers qui ont une page de détail
 * viennent de `services` ; les autres (sans page pour l'instant) sont décrits
 * ici à partir des fiches de poste de `jobs.ts`, et mènent au formulaire.
 */
export interface MetierCarte {
  slug: string;
  formValue: string;
  menuLabel: string;
  prixDepuis: string;
  confie: string[];
  logiciels: string[];
  situations: Situation[];
  /** Page de détail, si elle existe. Sinon la carte mène à /contact. */
  hasPage: boolean;
  /** Mention de public visé, affichée en badge. */
  cible?: string;
}

const metiersSansPage: MetierCarte[] = [
  {
    slug: 'economiste',
    formValue: 'Économiste de la construction',
    menuLabel: 'Économiste de la construction',
    prixDepuis: 'Sur devis',
    confie: [
      'Métrés et trames de DPGF',
      'CCTP et notices descriptives',
      'Déboursés secs et prix de revient',
    ],
    logiciels: ['Excel', 'AutoCAD'],
    situations: ['appel-offres', 'poste-vacant', 'dirigeant'],
    hasPage: false,
  },
  {
    slug: 'dessin',
    formValue: 'Dessin et DAO',
    menuLabel: 'Dessin et DAO',
    prixDepuis: 'Sur devis',
    confie: [
      'Plans d’exécution et de détail',
      'Mise au propre de relevés et de croquis',
      'Plans de synthèse 2D',
    ],
    logiciels: ['AutoCAD', 'Revit', 'vos gabarits et cartouches'],
    situations: ['appel-offres', 'poste-vacant', 'dirigeant'],
    hasPage: false,
  },
  {
    slug: 'vrd',
    formValue: 'Études VRD',
    menuLabel: 'Études VRD',
    prixDepuis: 'Sur devis',
    confie: [
      'Plans de voirie, réseaux EP / EU et éclairage',
      'Profils en long et en travers, cubatures',
      'CCTP, DPGF et estimatifs VRD',
    ],
    logiciels: ['AutoCAD', 'Civil 3D', 'Mensura', 'Covadis'],
    situations: ['poste-vacant'],
    hasPage: false,
  },
];

function toCarte(s: Service): MetierCarte {
  return {
    slug: s.slug,
    formValue: s.formValue,
    menuLabel: s.menuLabel,
    prixDepuis: s.prixDepuis,
    confie: s.confie,
    logiciels: s.logiciels,
    situations: s.situations,
    hasPage: true,
    cible: s.slug === 'etudes-de-prix' ? 'Pour les entreprises de gros œuvre et TCE' : undefined,
  };
}

/** Ordre d'affichage sur /services : le métier prioritaire de l'ICP en premier. */
const ORDRE_CARTES = ['etudes-de-prix', 'economiste', 'dessin', 'bim-revit', 'structure-beton-arme', 'vrd'];

export const metiersCartes: MetierCarte[] = [...services.map(toCarte), ...metiersSansPage].sort(
  (a, b) => ORDRE_CARTES.indexOf(a.slug) - ORDRE_CARTES.indexOf(b.slug),
);

/** Métier transmis par ?service= au formulaire de contact (avec ou sans page de détail). */
export function getMetier(slug: string): MetierCarte | undefined {
  return metiersCartes.find((m) => m.slug === slug);
}
