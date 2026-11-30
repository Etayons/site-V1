export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Qu'est-ce qu'Etayons ?",
    answer:
      "Etayons est une entreprise franco-malgache qui étaye les équipes techniques du BTP et des bureaux d'études. Nous mettons à disposition des ingénieurs et projeteurs francophones dédiés, basés à Madagascar, en structure béton armé, VRD, BIM et études de prix, pour renforcer votre capacité de production sans recruter, avec un démarrage en 3 semaines.",
  },
  {
    question: 'Quel type de contrat proposez-vous et avec quelle souplesse ?',
    answer:
      "Un contrat-cadre B2B, complété par un accord d'application par Relais. Chaque Relais fait l'objet d'un engagement de 6 mois, renouvelable, avec une période test de 3 mois. Vous ajoutez des Relais au rythme de votre plan de charge, sans embauche de votre côté.",
  },
  {
    question: "Comment se passe le pilotage d'une équipe à distance ?",
    answer:
      "Nos collaborateurs travaillent directement dans vos outils, en temps réel. Avec seulement +1h de décalage l'été et +2h l'hiver, les échanges se font en continu sur toute votre journée : méthodes partagées, reporting transparent, aucun tunnel de production opaque.",
  },
  {
    question: 'Quelles sont les qualifications de vos équipes ?',
    answer:
      'Des ingénieurs et techniciens diplômés, entièrement francophones, rompus aux référentiels européens et aux logiciels métiers exigeants : AutoCAD, Revit, SolidWorks, Tekla, Robot ou encore Advance Design.',
  },
  {
    question: 'Que se passe-t-il si le profil retenu ne convient pas ?',
    answer:
      "Vous restez libre à chaque étape : aucun profil présenté ne vous engage. Et si, au cours des trois premiers mois de collaboration, le Relais intégré ne répond pas à vos attentes, nous organisons son remplacement sous 30 jours.",
  },
  {
    question: 'D\'où viennent vos talents ?',
    answer:
      "D'un vivier de plusieurs milliers de profils techniques à Madagascar, pays francophone dont les ingénieurs sont formés aux méthodologies européennes et reconnus pour leur engagement.",
  },
  {
    question: 'Sous quel délai le Relais est-il opérationnel ?',
    answer:
      'Environ 3 semaines, de la fiche de mission au premier jour travaillé : identification et qualification des candidats, puis vos entretiens de validation.',
  },
  {
    question: 'Quelles garanties de sécurité et de confidentialité offrez-vous ?',
    answer:
      "NDA signé dès le départ, droits d'accès attribués au plus juste, projets strictement cloisonnés et équipes formées en continu à la sécurité industrielle. Une assurance cyber-risques est par ailleurs incluse dans nos prestations.",
  },
  {
    question: 'Qui manage le Relais au quotidien ?',
    answer:
      'Le pilotage technique vous revient : plan de charge, méthodes, contrôle qualité. Nous prenons en charge tout le reste (contrat de travail, matériel, administratif, assiduité et management RH), avec des points qualité réguliers organisés ensemble.',
  },
  {
    question: 'Comment sont fournis le matériel et les accès ?',
    answer:
      'Chaque mission précise l\'équipement fourni par Etayons : poste dimensionné au besoin, double écran, connexion dédiée, suite bureautique. Vos accès métiers (VPN/SSO, licences, lignes dédiées) restent délivrés et validés par vos soins.',
  },
  {
    question: 'Votre modèle est-il éthique vis-à-vis de vos équipes ?',
    answer:
      "Oui, c'est son fondement : salaires positionnés dans le haut du marché malgache de l'ingénierie, conditions de travail premium, formation continue et parcours de carrière structuré. Un partenariat durable ne se construit pas autrement.",
  },
];

/**
 * Questions reprises sur /services, dans l'ordre où le prospect se les pose
 * avant de signer. Mêmes réponses que la FAQ générale : une seule source.
 */
const SERVICES_FAQ_QUESTIONS = [
  "Comment se passe le pilotage d'une équipe à distance ?",
  'Quelles sont les qualifications de vos équipes ?',
  'Quelles garanties de sécurité et de confidentialité offrez-vous ?',
  'Que se passe-t-il si le profil retenu ne convient pas ?',
  'Comment sont fournis le matériel et les accès ?',
];

export const servicesFaqItems: FaqItem[] = SERVICES_FAQ_QUESTIONS.map((q) => {
  const item = faqItems.find((i) => i.question === q);
  if (!item) throw new Error(`Question absente de faqItems : ${q}`);
  return item;
});
