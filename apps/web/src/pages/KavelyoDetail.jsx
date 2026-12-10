import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

const KAVELYO_URL = "https://kavelyo.ronnagroup.net";
const KAVELYO_TRIAL_URL = `${KAVELYO_URL}/?auth=1`;
const KAVELYO_PRICING_URL = `${KAVELYO_URL}/?page=pricing`;
const ASSETS = {
  logo: "/realisations/kavelyo/kavelyo-logo.png",
  home: "/realisations/kavelyo/kavelyo-accueil.jpg",
  login: "/realisations/kavelyo/kavelyo-connexion.jpg",
  dashboard: "/realisations/kavelyo/kavelyo-dashboard.jpg",
  scrum: "/realisations/kavelyo/kavelyo-scrum.jpg",
  suppliers: "/realisations/kavelyo/kavelyo-fournisseurs.jpg",
  workspace: "/realisations/kavelyo/kavelyo-espace.jpg"
};

const CAPABILITIES = [
  { title: "Planification prédictive", text: "Structure WBS, jalons, dépendances, calendrier et diagramme de Gantt pour construire une trajectoire claire." },
  { title: "Agile, Scrum et Kanban", text: "Backlog, epics, user stories, anomalies, sprints, tableaux Kanban et rituels Scrum réunis dans le même outil de gestion de projet." },
  { title: "Automatisations sans code", text: "Créez des notifications, des actions de suivi et des changements de priorité sans développement spécifique." },
  { title: "Recherche globale", text: "Retrouvez rapidement une activité, une décision, un risque ou une information à travers tous vos projets autorisés." },
  { title: "Modifications groupées", text: "Actualisez en une seule opération le statut, la priorité, le responsable ou l’échéance de plusieurs activités." },
  { title: "Activités structurées", text: "Sous-tâches, activités récurrentes, rappels et modèles de projets personnalisés accélèrent la préparation du travail." },
  { title: "Tableaux de bord", text: "Composez des vues personnalisables pour suivre l’avancement, les délais, les charges et les indicateurs essentiels." },
  { title: "Rapports et synthèses", text: "Générez des rapports PowerPoint, PDF et Excel, ainsi que des synthèses chiffrées planifiées." },
  { title: "Budgets et risques", text: "La gestion des budgets et des risques reste reliée aux fournisseurs, achats, décisions et objectifs du projet." },
  { title: "Collaboration sécurisée", text: "Comptes individuels, rôles et accès séparés par projet protègent les données de chaque équipe." },
  { title: "Documentation de projet", text: "Pages, sous-pages, recherche, imports, exports, statuts et validation d’une version précise structurent la connaissance du projet." },
  { title: "Réunions et comptes rendus", text: "Préparez la réunion, consignez notes, décisions et actions, puis classez un compte rendu révisable sans écraser l’historique." },
  { title: "Web responsive", text: "Une interface conçue pour travailler sur ordinateur comme sur mobile, directement depuis un navigateur." },
  { title: "Français et anglais", text: "Kavelyo accompagne les équipes francophones et anglophones dans un environnement adapté à leur langue." }
];

const AUDIENCES = [
  "Chefs de projet",
  "Consultants et indépendants",
  "Étudiants",
  "Scrum Masters",
  "Product Owners",
  "Équipes techniques",
  "PME et startups",
  "Cabinets de conseil",
  "Entreprises multi-projets",
  "Grandes organisations"
];

const PLANS = [
  {
    name: "Découverte",
    audience: "Pour découvrir Kavelyo et gérer ses premiers projets.",
    price: "Gratuit",
    features: ["1 utilisateur", "Jusqu’à 2 projets personnels", "Gestion prédictive, Scrum et hybride", "Planning, risques et fournisseurs", "Stockage limité"],
    cta: "Commencer gratuitement"
  },
  {
    name: "Personnel Pro",
    audience: "Pour les chefs de projet, consultants, étudiants et indépendants.",
    price: "5 000 FCFA",
    period: "par mois",
    annual: "50 000 FCFA par an",
    features: ["1 utilisateur", "Projets personnels illimités", "Synchronisation Web et Desktop", "Exports et sauvegardes", "Rappels par e-mail", "2 Go de stockage"],
    cta: "Choisir Personnel Pro"
  },
  {
    name: "Équipe",
    audience: "Pour les PME et les équipes projet collaboratives.",
    price: "6 000 FCFA",
    period: "par membre / mois",
    annual: "60 000 FCFA par membre / an",
    featured: true,
    features: ["À partir de 3 membres", "Organisations, invitations et rôles", "Projets collaboratifs", "Scrum en temps réel", "Commentaires, mentions et historique", "Rapports d’équipe et Daily Scrum", "10 Go de stockage partagé"],
    cta: "Choisir l’offre Équipe"
  },
  {
    name: "Business",
    audience: "Pour les organisations qui pilotent plusieurs projets.",
    price: "9 000 FCFA",
    period: "par membre / mois",
    annual: "90 000 FCFA par membre / an",
    features: ["À partir de 10 membres", "Toutes les fonctions de l’offre Équipe", "Portefeuille multi-projets", "Automatisations avancées", "Assistant de pilotage", "Détection des risques", "Journal d’audit", "Support prioritaire", "50 Go de stockage"],
    cta: "Choisir Business"
  },
  {
    name: "Entreprise",
    audience: "Pour les grandes organisations ayant des exigences particulières.",
    price: "Sur devis",
    features: ["Nombre de membres adapté au besoin", "Hébergement dédié ou installation privée", "Authentification d’entreprise", "Gestion centralisée des identités", "Sauvegardes et migration accompagnée", "Engagements de service personnalisés", "Support et conditions contractuelles sur mesure"],
    cta: "Demander une offre"
  }
];

function MacLaptopIcon() {
  return (
    <svg viewBox="0 0 80 80" role="img" aria-labelledby="kavelyo-macos-icon-title">
      <title id="kavelyo-macos-icon-title">Ordinateur portable représentant la future application Kavelyo pour macOS</title>
      <rect x="14" y="14" width="52" height="38" rx="5" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M8 58h64l-5 8H13l-5-8Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
      <path d="M40 25c-4 0-7 3.4-7 7.8 0 5.5 3.6 10.2 7 10.2s7-4.7 7-10.2c0-4.4-3-7.8-7-7.8Z" fill="currentColor" opacity=".9" />
      <path d="M42 22c.4-2.4 2.1-4.1 4.3-4.7-.1 2.5-1.8 4.3-4.3 4.7Z" fill="currentColor" />
    </svg>
  );
}

function WindowsDesktopIcon() {
  return (
    <svg viewBox="0 0 80 80" role="img" aria-labelledby="kavelyo-windows-icon-title">
      <title id="kavelyo-windows-icon-title">Ordinateur représentant la future application Kavelyo pour Windows</title>
      <rect x="10" y="11" width="60" height="43" rx="5" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M31 67h18M36 54v13M44 54v13" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      <path d="m27 25 11-1.5v9H27v-7.5Zm13-1.8L53 21.5v11H40v-9.3ZM27 35h11v9L27 42.5V35Zm13 0h13v11l-13-1.8V35Z" fill="currentColor" opacity=".9" />
    </svg>
  );
}

export default function KavelyoDetail() {
  return (
    <>
      <SEO
        title="Kavelyo — Logiciel complet de gestion de projet | Ronna Group"
        description="Découvrez Kavelyo, le logiciel de gestion de projet de Ronna Group : planning, Gantt, Scrum, documentation de projet, comptes rendus, décisions, actions, budgets et risques."
        canonical="https://www.ronnagroup.net/realisations/kavelyo"
        keywords="Kavelyo, logiciel de gestion de projet, outil de gestion de projet, logiciel de gestion de projet en Afrique, project management software, gestion de projet Agile et Scrum, diagramme de Gantt, automatisation de projet, gestion des budgets et des risques, Ronna Group"
        image={ASSETS.home}
        type="website"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Kavelyo",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web browser",
          url: KAVELYO_URL,
          image: "https://www.ronnagroup.net/realisations/kavelyo/kavelyo-accueil.jpg",
          description: "Logiciel complet de gestion de projet édité par Ronna Group pour planifier, automatiser et piloter les projets, leur documentation, leurs réunions, décisions et actions.",
          creator: { "@type": "Organization", name: "Ronna Group", url: "https://www.ronnagroup.net" },
          offers: { "@type": "AggregateOffer", lowPrice: "0", highPrice: "9000", priceCurrency: "XOF", offerCount: "5" }
        }}
      />

      <main className="rg-kavelyo">
        <section className="rg-kavelyo__hero">
          <div className="rg-kavelyo__hero-copy">
            <Link className="rg-kavelyo__back" to="/realisations">Toutes les réalisations</Link>
            <span className="rg-kavelyo__eyebrow">SaaS · Gestion de projet · Collaboration</span>
            <div className="rg-kavelyo__brand">
              <img src={ASSETS.logo} alt="Logo officiel Kavelyo" width="72" height="72" />
              <div><h1>Kavelyo</h1><p>Du plan à l’impact.</p></div>
            </div>
            <h2>Le logiciel complet pour planifier, automatiser et piloter vos projets.</h2>
            <p>
              Kavelyo est le logiciel de gestion de projet de Ronna Group conçu pour planifier,
              automatiser et piloter les projets prédictifs, Agile, Scrum et hybrides. Il centralise
              les activités, sprints, équipes, budgets, risques, fournisseurs, décisions, rapports,
              documentation de projet et comptes rendus dans un espace sécurisé accessible partout.
            </p>
            <div className="rg-kavelyo__hero-actions">
              <a href={KAVELYO_URL} target="_blank" rel="noreferrer">Découvrir Kavelyo</a>
              <a href={KAVELYO_TRIAL_URL} target="_blank" rel="noreferrer">Essayer gratuitement pendant 30 jours</a>
            </div>
            <div className="rg-kavelyo__status"><i /> Disponible en ligne</div>
          </div>

          <figure className="rg-kavelyo__hero-visual">
            <img
              src={ASSETS.home}
              alt="Page d’accueil de Kavelyo présentant son identité visuelle et son accès à la plateforme"
              width="2000"
              height="1063"
              fetchpriority="high"
            />
          </figure>
        </section>

        <section className="rg-kavelyo__intro" id="decouvrir">
          <div>
            <span className="rg-kavelyo__eyebrow">Le produit</span>
            <h2>Du cadrage initial à la clôture du projet.</h2>
          </div>
          <div className="rg-kavelyo__intro-copy">
            <p>
              Disponible en application Web, Kavelyo accompagne les chefs de projet et leurs équipes
              depuis le cadrage initial jusqu’à la clôture. Ce logiciel de gestion de projet en Afrique
              répond aussi aux besoins d’équipes internationales à la recherche d’un project management
              software accessible sur ordinateur et sur mobile.
            </p>
            <p>
              Chaque organisation peut créer son espace, inviter ses collaborateurs, attribuer
              des rôles et suivre l’avancement en temps réel. La gestion de projet Agile et Scrum,
              le diagramme de Gantt, l’automatisation de projet et les tableaux de bord restent
              connectés aux activités et aux objectifs. Chaque collaborateur dispose de son propre
              compte et de ses autorisations.
            </p>
            <p>
              Les rapports, commentaires, mentions, notifications et synthèses planifiées facilitent
              la circulation de l’information. La gestion des budgets et des risques, des fournisseurs,
              des achats et des décisions s’effectue dans un espace sécurisé et personnalisable.
            </p>
            <p className="rg-kavelyo__ownership">
              Kavelyo est un logiciel conçu, développé et édité par <a href="https://www.ronnagroup.net">Ronna Group</a>.
            </p>
          </div>
        </section>

        <section className="rg-kavelyo__showcase">
          <div className="rg-kavelyo__section-head">
            <span className="rg-kavelyo__eyebrow">Vision d’ensemble</span>
            <h2>Les signaux essentiels pour décider avec clarté.</h2>
            <p>Progression, échéances, budgets, risques et santé du projet sont réunis dans un tableau de bord lisible.</p>
          </div>
          <figure className="rg-kavelyo__frame rg-kavelyo__frame--large">
            <img
              src={ASSETS.dashboard}
              alt="Tableau de bord sombre de Kavelyo avec indicateurs de progression, budget, risques et trajectoire du projet"
              width="2000"
              height="1083"
              loading="lazy"
            />
          </figure>
        </section>

        <section className="rg-kavelyo__hybrid">
          <div className="rg-kavelyo__hybrid-copy">
            <span className="rg-kavelyo__eyebrow">Pilotage hybride</span>
            <h2>La rigueur du prédictif. La souplesse de l’Agile.</h2>
            <p>
              Kavelyo permet d’adapter la méthode au projet sans fragmenter les informations.
              Les jalons, activités, user stories, responsabilités et décisions restent reliés.
            </p>
            <div className="rg-kavelyo__mode-list">
              <article><strong>Prédictif</strong><span>WBS, planning, diagramme de Gantt, dépendances et jalons.</span></article>
              <article><strong>Agile</strong><span>Backlog, sprints, Kanban et rituels Scrum.</span></article>
              <article><strong>Hybride</strong><span>Une trajectoire commune entre les deux approches.</span></article>
            </div>
          </div>
          <figure className="rg-kavelyo__frame">
            <img
              src={ASSETS.scrum}
              alt="Espace Scrum de Kavelyo avec objectif produit, tableau, backlog, événements et création de sprint"
              width="2000"
              height="1083"
              loading="lazy"
            />
          </figure>
        </section>

        <section className="rg-kavelyo__capabilities">
          <div className="rg-kavelyo__section-head rg-kavelyo__section-head--light">
            <span className="rg-kavelyo__eyebrow">Fonctionnalités</span>
            <h2>Un poste de pilotage complet.</h2>
            <p>Les dimensions techniques, humaines, financières et organisationnelles restent visibles dans le même environnement.</p>
          </div>
          <div className="rg-kavelyo__capability-grid">
            {CAPABILITIES.map((capability) => (
              <article key={capability.title}>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rg-kavelyo__knowledge" aria-labelledby="kavelyo-knowledge-title">
          <div className="rg-kavelyo__knowledge-copy">
            <span className="rg-kavelyo__eyebrow">Documentation et connaissance</span>
            <h2 id="kavelyo-knowledge-title">La documentation de projet reste vivante, reliée et maîtrisée.</h2>
            <p>
              Chaque projet dispose de son espace documentaire et la base de connaissances projet
              transversale permet de retrouver les contenus autorisés à travers plusieurs projets.
            </p>
            <div className="rg-kavelyo__knowledge-groups">
              <article>
                <h3>Organiser et retrouver</h3>
                <p>Pages, sous-pages, recherche documentaire, commentaires et illustrations.</p>
                <p>Import Word, PDF, Markdown ou texte. Export Markdown, Word ou PDF.</p>
              </article>
              <article>
                <h3>Réviser et valider</h3>
                <p>Brouillon, à valider, validé ou archivé, avec propriétaire du document.</p>
                <p>Révision et validation d’une version précise, plus historique des actions sensibles.</p>
              </article>
              <article>
                <h3>Relier au travail réel</h3>
                <p>
                  Les documents peuvent être associés aux activités, backlog, risques, actions,
                  décisions, réunions, sprints, parties prenantes, fournisseurs, contrats, coûts,
                  problèmes et changements.
                </p>
              </article>
            </div>
          </div>
          <div className="rg-kavelyo__document-preview" role="img" aria-label="Aperçu d’une documentation de projet Kavelyo avec statut, propriétaire, version et éléments reliés">
            <div className="rg-kavelyo__document-topbar">
              <span>Base de connaissances / Projet Horizon</span>
              <span>Version 4</span>
            </div>
            <div className="rg-kavelyo__document-heading">
              <div><small>Documentation du projet</small><h3>Plan de déploiement</h3></div>
              <span>À valider</span>
            </div>
            <dl>
              <div><dt>Propriétaire</dt><dd>Direction de projet</dd></div>
              <div><dt>Révision</dt><dd>Version précise en attente</dd></div>
            </dl>
            <div className="rg-kavelyo__document-body">
              <div className="rg-kavelyo__document-outline" aria-hidden="true">
                <span className="is-active">01. Cadrage</span><span>02. Planning</span><span>03. Risques</span><span>04. Validation</span>
              </div>
              <div className="rg-kavelyo__document-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </div>
            <div className="rg-kavelyo__document-links">
              <span>3 activités</span><span>2 décisions</span><span>1 risque</span><span>Compte rendu lié</span>
            </div>
          </div>
        </section>

        <section className="rg-kavelyo__meetings" aria-labelledby="kavelyo-meetings-title">
          <div className="rg-kavelyo__meetings-head">
            <span className="rg-kavelyo__eyebrow">Réunions et gouvernance</span>
            <h2 id="kavelyo-meetings-title">Du rendez-vous au compte rendu, sans perdre les décisions.</h2>
            <p>
              La gestion des décisions et le suivi des actions prolongent naturellement la réunion.
              Le compte rendu de réunion rejoint ensuite la documentation du projet avec sa propre histoire.
            </p>
          </div>
          <ol className="rg-kavelyo__meeting-flow" aria-label="Cycle d’une réunion dans Kavelyo">
            <li><strong>Planifier</strong><span>Objet, participants et ordre du jour.</span></li>
            <li><strong>Démarrer</strong><span>Ouvrir la séance préparée.</span></li>
            <li><strong>Prendre des notes</strong><span>Structurer les échanges utiles.</span></li>
            <li><strong>Consigner les décisions</strong><span>Formaliser ce qui a été arbitré.</span></li>
            <li><strong>Attribuer les actions</strong><span>Responsable et échéance définis.</span></li>
            <li><strong>Clôturer</strong><span>Terminer la séance avec un état clair.</span></li>
            <li><strong>Générer le brouillon</strong><span>Préparer le compte rendu.</span></li>
            <li><strong>Classer automatiquement</strong><span>Ranger le document dans le projet.</span></li>
            <li><strong>Réviser et valider</strong><span>Conserver la version et son historique.</span></li>
          </ol>
          <div className="rg-kavelyo__meeting-summary" aria-label="Parcours synthétique de la réunion">
            <span>Réunion</span><i aria-hidden="true" /><span>Décisions et actions</span><i aria-hidden="true" /><span>Compte rendu</span><i aria-hidden="true" /><span>Documentation</span>
          </div>
          <div className="rg-kavelyo__meeting-notes">
            <p>Les décisions et actions alimentent leurs registres sans duplication.</p>
            <p>Un compte rendu existant n’est jamais écrasé : chaque révision conserve son historique.</p>
            <p>Kavelyo n’enregistre ni audio ni vidéo et ne revendique aucune transcription automatique ou fonction d’intelligence artificielle pour ce parcours.</p>
          </div>
        </section>

        <section className="rg-kavelyo__beyond">
          <div className="rg-kavelyo__section-head">
            <span className="rg-kavelyo__eyebrow">Au-delà des tâches</span>
            <h2>Fournisseurs, contrats et engagements restent reliés au projet.</h2>
          </div>
          <figure className="rg-kavelyo__frame rg-kavelyo__frame--large">
            <img
              src={ASSETS.suppliers}
              alt="Module Fournisseurs et Achats de Kavelyo avec synthèse, consultations, offres, contrats et évaluations"
              width="2000"
              height="1089"
              loading="lazy"
            />
          </figure>
        </section>

        <section className="rg-kavelyo__impact">
          <div>
            <span className="rg-kavelyo__eyebrow">Ce qui différencie Kavelyo</span>
            <h2>Comprendre les conséquences, pas seulement suivre les tâches.</h2>
          </div>
          <div>
            <p>
              La chaîne d’impact permet de visualiser comment une décision, un retard,
              un risque, une dépense ou un fournisseur influence les autres éléments du projet.
            </p>
            <div className="rg-kavelyo__impact-flow" aria-label="Éléments reliés par la chaîne d’impact">
              <span>Décisions</span><span>Délais</span><span>Risques</span><span>Coûts</span><span>Livrables</span>
            </div>
          </div>
        </section>

        <section className="rg-kavelyo__gallery">
          <div className="rg-kavelyo__section-head">
            <span className="rg-kavelyo__eyebrow">Une expérience cohérente</span>
            <h2>De la connexion à l’administration de l’espace.</h2>
          </div>
          <div className="rg-kavelyo__gallery-grid">
            <figure className="rg-kavelyo__frame rg-kavelyo__frame--wide">
              <img
                src={ASSETS.login}
                alt="Écran de connexion de Kavelyo avec présentation du produit et accès au mode aperçu"
                width="2000"
                height="1081"
                loading="lazy"
              />
            </figure>
            <figure className="rg-kavelyo__frame rg-kavelyo__frame--wide">
              <img
                src={ASSETS.workspace}
                alt="Administration d’un espace de travail Kavelyo avec membres, projets et offres professionnelles"
                width="2000"
                height="1090"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        <section className="rg-kavelyo__desktop" aria-labelledby="kavelyo-desktop-title">
          <div className="rg-kavelyo__desktop-head">
            <div>
              <span className="rg-kavelyo__eyebrow">Applications Desktop</span>
              <h2 id="kavelyo-desktop-title">Kavelyo bientôt disponible sur macOS et Windows</h2>
            </div>
            <span className="rg-kavelyo__desktop-version">Version 0.21.0 en validation</span>
          </div>
          <p className="rg-kavelyo__desktop-lead">
            Retrouvez prochainement Kavelyo dans une application Desktop dédiée. Connectez-vous
            avec votre compte habituel et accédez à vos espaces, projets et données synchronisées,
            directement depuis votre ordinateur.
          </p>
          <div className="rg-kavelyo__desktop-grid">
            <article className="rg-kavelyo__desktop-card">
              <div className="rg-kavelyo__desktop-icon"><MacLaptopIcon /></div>
              <div>
                <span>Application de gestion de projet pour macOS</span>
                <h3>macOS</h3>
                <p>Bientôt disponible</p>
              </div>
              <button type="button" disabled>Téléchargement prochainement disponible</button>
            </article>
            <article className="rg-kavelyo__desktop-card">
              <div className="rg-kavelyo__desktop-icon"><WindowsDesktopIcon /></div>
              <div>
                <span>Application de gestion de projet pour Windows</span>
                <h3>Windows</h3>
                <p>Bientôt disponible</p>
              </div>
              <button type="button" disabled>Téléchargement prochainement disponible</button>
            </article>
          </div>
          <p className="rg-kavelyo__desktop-note">
            Le logiciel de gestion de projet Kavelyo reste disponible en ligne pendant la validation
            de ses futures applications Desktop. Aucun installateur non signé n’est proposé au téléchargement.
          </p>
        </section>

        <section className="rg-kavelyo__audience">
          <div>
            <span className="rg-kavelyo__eyebrow">Pour qui ?</span>
            <h2>Conçu pour les équipes qui doivent avancer ensemble.</h2>
          </div>
          <div className="rg-kavelyo__audience-list">
            {AUDIENCES.map((audience) => <span key={audience}>{audience}</span>)}
          </div>
        </section>

        <section className="rg-kavelyo__pricing" id="offres">
          <div className="rg-kavelyo__pricing-head">
            <span className="rg-kavelyo__eyebrow">Offres professionnelles</span>
            <h2>Une offre adaptée à chaque façon de piloter.</h2>
            <p>Commencez gratuitement, puis faites évoluer votre espace selon le nombre de projets, de membres et vos besoins d’administration.</p>
          </div>
          <div className="rg-kavelyo__pricing-grid">
            {PLANS.map((plan) => (
              <article className={`rg-kavelyo__plan${plan.featured ? " rg-kavelyo__plan--featured" : ""}`} key={plan.name}>
                {plan.featured && <span className="rg-kavelyo__plan-label">Pour les équipes</span>}
                <h3>{plan.name}</h3>
                <p className="rg-kavelyo__plan-audience">{plan.audience}</p>
                <div className="rg-kavelyo__plan-price">
                  <strong>{plan.price}</strong>
                  {plan.period && <span>{plan.period}</span>}
                </div>
                {plan.annual && <p className="rg-kavelyo__plan-annual">{plan.annual}</p>}
                <ul>
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <a className="rg-kavelyo__plan-cta" href={KAVELYO_PRICING_URL} target="_blank" rel="noreferrer">{plan.cta}</a>
              </article>
            ))}
          </div>
          <div className="rg-kavelyo__pricing-notes">
            <p>Les offres annuelles correspondent à dix mois facturés, soit deux mois offerts.</p>
            <p>Les observateurs en lecture seule et les fournisseurs externes ne consomment pas de siège payant.</p>
            <small>Applications de bureau bientôt disponibles.</small>
          </div>
        </section>

        <section className="rg-kavelyo__cta">
          <div>
            <span className="rg-kavelyo__eyebrow">Passez à l’action</span>
            <h2>Donnez à vos projets un cadre clair, une équipe alignée et des décisions traçables.</h2>
            <p>Créez votre espace, configurez votre premier projet et invitez votre équipe.</p>
          </div>
          <a href={KAVELYO_URL} target="_blank" rel="noreferrer">Commencer avec Kavelyo</a>
        </section>
      </main>
      <style>{css}</style>
    </>
  );
}

const css = `
.rg-kavelyo{--violet:#1556ff;--violet-soft:#78a6ff;--cyan:#ff8a1f;--ink:#070d20;--panel:#101936;min-height:100vh;padding-top:110px;overflow:hidden;color:#fff;background:#070d20}.rg-kavelyo *{box-sizing:border-box;min-width:0}.rg-kavelyo a{text-decoration:none}.rg-kavelyo__eyebrow{display:block;color:#78a6ff;font-size:13px;font-weight:850;letter-spacing:1.5px;text-transform:uppercase}
.rg-kavelyo__hero{max-width:1280px;margin:0 auto;padding:68px 28px 86px;display:grid;grid-template-columns:minmax(360px,.82fr) minmax(0,1.18fr);gap:48px;align-items:center}.rg-kavelyo__back{display:inline-flex;margin-bottom:35px;color:rgba(255,255,255,.64);font-size:14px;font-weight:750}.rg-kavelyo__back:hover{color:#fff}.rg-kavelyo__brand{margin:18px 0 6px;display:flex;align-items:center;gap:18px}.rg-kavelyo__brand>img{width:72px;height:72px;flex:0 0 auto;object-fit:contain}.rg-kavelyo__hero h1{margin:0;font-size:clamp(64px,7vw,96px);line-height:.9;letter-spacing:-5px}.rg-kavelyo__brand p{margin:12px 0 0;color:#78a6ff;font-size:16px;font-weight:800;letter-spacing:.3px}.rg-kavelyo__hero h2{max-width:590px;margin:24px 0 18px;font-size:clamp(31px,4vw,51px);line-height:1.04;letter-spacing:-1.8px}.rg-kavelyo__hero-copy>p{max-width:590px;margin:0;color:rgba(255,255,255,.68);font-size:17px;line-height:1.72}.rg-kavelyo__hero-actions{margin-top:30px;display:flex;gap:10px;flex-wrap:wrap}.rg-kavelyo__hero-actions a,.rg-kavelyo__plan-cta,.rg-kavelyo__cta>a{min-height:48px;padding:0 20px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.14);border-radius:12px;background:linear-gradient(135deg,#1266ff,#0a49c8);color:#fff;font-size:15px;font-weight:800}.rg-kavelyo__hero-actions a:nth-child(2){background:rgba(255,255,255,.04)}.rg-kavelyo__hero-actions a:nth-child(3){border-color:rgba(255,138,31,.52);background:rgba(255,138,31,.1);color:#ffbd7b}.rg-kavelyo__status{margin-top:20px;display:flex;align-items:center;gap:9px;color:rgba(255,255,255,.64);font-size:14px}.rg-kavelyo__status i{width:8px;height:8px;border-radius:50%;background:#50d6a5;box-shadow:0 0 0 5px rgba(80,214,165,.11)}.rg-kavelyo__hero-visual{aspect-ratio:16/9;margin:0;display:grid;place-items:center;overflow:hidden;border:1px solid rgba(255,255,255,.13);border-radius:20px;background:#101936;box-shadow:0 36px 100px rgba(0,0,0,.42);transform:perspective(1400px) rotateY(-3deg)}.rg-kavelyo__hero-visual img,.rg-kavelyo__frame img{width:100%;height:100%;display:block;object-fit:cover}
.rg-kavelyo__intro{padding:82px max(28px,calc((100vw - 1120px)/2));display:grid;grid-template-columns:.9fr 1.1fr;gap:90px;background:#f5f7fb;color:#11182d}.rg-kavelyo__intro .rg-kavelyo__eyebrow,.rg-kavelyo__capabilities .rg-kavelyo__eyebrow{color:#154fd1}.rg-kavelyo__intro h2,.rg-kavelyo__showcase h2,.rg-kavelyo__hybrid h2,.rg-kavelyo__capabilities h2,.rg-kavelyo__beyond h2,.rg-kavelyo__impact h2,.rg-kavelyo__gallery h2,.rg-kavelyo__audience h2,.rg-kavelyo__pricing h2,.rg-kavelyo__cta h2{margin:12px 0 0;font-size:clamp(34px,4.5vw,54px);line-height:1.05;letter-spacing:-1.8px}.rg-kavelyo__intro-copy{display:grid;gap:14px}.rg-kavelyo__intro-copy p{margin:0;color:#4e596f;font-size:17px;line-height:1.75}.rg-kavelyo__ownership{padding-top:8px;border-top:1px solid #dde2ec}.rg-kavelyo__ownership a{color:#0a49c8;font-weight:800}
.rg-kavelyo__showcase,.rg-kavelyo__beyond,.rg-kavelyo__gallery{padding:90px 28px}.rg-kavelyo__section-head{max-width:820px;margin:0 auto 38px;text-align:center}.rg-kavelyo__section-head>p{max-width:680px;margin:16px auto 0;color:rgba(255,255,255,.62);font-size:17px;line-height:1.7}.rg-kavelyo__frame{margin:0;overflow:hidden;border:1px solid rgba(255,255,255,.13);border-radius:18px;background:#111936;box-shadow:0 30px 90px rgba(0,0,0,.3)}.rg-kavelyo__frame--large{max-width:1200px;aspect-ratio:16/8.8;margin:0 auto}.rg-kavelyo__hybrid{max-width:1200px;margin:0 auto;padding:90px 28px;display:grid;grid-template-columns:minmax(330px,.78fr) minmax(0,1.22fr);gap:54px;align-items:center;border-top:1px solid rgba(255,255,255,.09)}.rg-kavelyo__hybrid-copy>p{margin:18px 0 0;color:rgba(255,255,255,.64);font-size:17px;line-height:1.75}.rg-kavelyo__hybrid .rg-kavelyo__frame{aspect-ratio:16/9}.rg-kavelyo__mode-list{margin-top:28px;display:grid;gap:10px}.rg-kavelyo__mode-list article{padding:15px 0;display:grid;grid-template-columns:100px 1fr;gap:16px;border-bottom:1px solid rgba(255,255,255,.1)}.rg-kavelyo__mode-list strong{color:#fff;font-size:15px}.rg-kavelyo__mode-list span{color:rgba(255,255,255,.58);font-size:15px;line-height:1.5}
.rg-kavelyo__capabilities{padding:90px max(28px,calc((100vw - 1120px)/2));background:#f5f7fb;color:#11182d}.rg-kavelyo__section-head--light>p{color:#5b667c}.rg-kavelyo__capability-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.rg-kavelyo__capability-grid article{padding:28px 24px;border:1px solid #dde2ed;border-radius:14px;background:#fff}.rg-kavelyo__capability-grid h3{margin:0 0 12px;font-size:20px}.rg-kavelyo__capability-grid p{margin:0;color:#5d687d;font-size:16px;line-height:1.65}.rg-kavelyo__knowledge h2,.rg-kavelyo__meetings h2{margin:12px 0 0;font-size:clamp(34px,4.5vw,54px);line-height:1.05;letter-spacing:-1.8px}.rg-kavelyo__knowledge{padding:90px max(28px,calc((100vw - 1120px)/2));display:grid;grid-template-columns:minmax(0,.95fr) minmax(420px,1.05fr);gap:58px;align-items:center;background:#070d20}.rg-kavelyo__knowledge-copy>p{margin:20px 0 0;color:rgba(255,255,255,.66);font-size:17px;line-height:1.72}.rg-kavelyo__knowledge-groups{margin-top:30px;display:grid;gap:12px}.rg-kavelyo__knowledge-groups article{padding:20px 22px;border:1px solid rgba(255,255,255,.1);border-radius:14px;background:rgba(255,255,255,.025)}.rg-kavelyo__knowledge-groups h3{margin:0 0 9px;font-size:19px}.rg-kavelyo__knowledge-groups p{margin:4px 0;color:rgba(255,255,255,.59);font-size:15px;line-height:1.6}.rg-kavelyo__document-preview{padding:25px;border:1px solid rgba(120,166,255,.24);border-radius:20px;background:linear-gradient(145deg,#121c3b,#0d1530);box-shadow:0 30px 90px rgba(0,0,0,.3)}.rg-kavelyo__document-topbar,.rg-kavelyo__document-heading,.rg-kavelyo__document-preview dl,.rg-kavelyo__document-links{display:flex;align-items:center;justify-content:space-between;gap:15px}.rg-kavelyo__document-topbar{padding-bottom:18px;border-bottom:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.5);font-size:12px}.rg-kavelyo__document-heading{padding:24px 0 20px}.rg-kavelyo__document-heading small{color:#78a6ff;font-size:11px;font-weight:800;letter-spacing:.8px;text-transform:uppercase}.rg-kavelyo__document-heading h3{margin:8px 0 0;font-size:27px}.rg-kavelyo__document-heading>span{padding:8px 10px;border-radius:999px;background:rgba(255,138,31,.1);color:#ffbd7b;font-size:12px;font-weight:800}.rg-kavelyo__document-preview dl{margin:0;padding:14px;border:1px solid rgba(255,255,255,.08);border-radius:12px;background:rgba(0,0,0,.13)}.rg-kavelyo__document-preview dl div{display:grid;gap:4px}.rg-kavelyo__document-preview dt{color:rgba(255,255,255,.43);font-size:11px}.rg-kavelyo__document-preview dd{margin:0;color:rgba(255,255,255,.78);font-size:13px}.rg-kavelyo__document-body{min-height:210px;margin-top:15px;padding:16px;display:grid;grid-template-columns:130px 1fr;gap:18px;border:1px solid rgba(255,255,255,.08);border-radius:12px;background:rgba(0,0,0,.12)}.rg-kavelyo__document-outline{display:grid;align-content:start;gap:8px}.rg-kavelyo__document-outline span{padding:8px;border-radius:8px;color:rgba(255,255,255,.4);font-size:11px}.rg-kavelyo__document-outline .is-active{background:rgba(21,86,255,.14);color:#b8ceff}.rg-kavelyo__document-lines{display:grid;align-content:start;gap:14px;padding-top:8px}.rg-kavelyo__document-lines i{height:9px;border-radius:999px;background:rgba(255,255,255,.1)}.rg-kavelyo__document-lines i:first-child{width:48%;height:14px;background:rgba(255,255,255,.24)}.rg-kavelyo__document-lines i:nth-child(3){width:83%}.rg-kavelyo__document-lines i:nth-child(4){width:67%}.rg-kavelyo__document-links{margin-top:15px;justify-content:flex-start;flex-wrap:wrap}.rg-kavelyo__document-links span{padding:7px 9px;border:1px solid rgba(120,166,255,.18);border-radius:999px;color:#9ebaff;font-size:11px}.rg-kavelyo__meetings{padding:90px max(28px,calc((100vw - 1120px)/2));background:#f5f7fb;color:#11182d}.rg-kavelyo__meetings .rg-kavelyo__eyebrow{color:#154fd1}.rg-kavelyo__meetings-head{max-width:850px}.rg-kavelyo__meetings-head>p{max-width:780px;margin:20px 0 0;color:#5b667c;font-size:17px;line-height:1.72}.rg-kavelyo__meeting-flow{margin:38px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;counter-reset:meeting;list-style:none}.rg-kavelyo__meeting-flow li{min-height:144px;padding:25px 22px 20px;border:1px solid #dde2ed;border-radius:14px;background:#fff;counter-increment:meeting}.rg-kavelyo__meeting-flow li::before{content:counter(meeting,decimal-leading-zero);display:block;margin-bottom:18px;color:#1556ff;font-size:12px;font-weight:900;letter-spacing:1px}.rg-kavelyo__meeting-flow strong{display:block;font-size:18px}.rg-kavelyo__meeting-flow span{display:block;margin-top:8px;color:#667187;font-size:14px;line-height:1.55}.rg-kavelyo__meeting-summary{margin-top:24px;padding:18px 20px;display:flex;align-items:center;justify-content:center;gap:13px;border-radius:14px;background:#101936;color:#fff}.rg-kavelyo__meeting-summary span{font-size:13px;font-weight:800;text-align:center}.rg-kavelyo__meeting-summary i{width:36px;height:1px;background:#5d80d9}.rg-kavelyo__meeting-notes{margin-top:16px;padding:20px 22px;border:1px solid #d7deeb;border-radius:14px;background:#edf1f8}.rg-kavelyo__meeting-notes p{margin:0;color:#505c72;font-size:14px;line-height:1.65}.rg-kavelyo__meeting-notes p+p{margin-top:5px}.rg-kavelyo__beyond{background:linear-gradient(180deg,#0a1128,#070d20)}
.rg-kavelyo__impact{max-width:1120px;margin:0 auto;padding:90px 28px;display:grid;grid-template-columns:.9fr 1.1fr;gap:80px;border-top:1px solid rgba(255,255,255,.09)}.rg-kavelyo__impact>div:last-child>p{margin:0;color:rgba(255,255,255,.65);font-size:17px;line-height:1.75}.rg-kavelyo__impact-flow{margin-top:25px;display:flex;flex-wrap:wrap;gap:8px}.rg-kavelyo__impact-flow span,.rg-kavelyo__audience-list span{padding:10px 13px;border:1px solid rgba(62,125,255,.24);border-radius:999px;background:rgba(20,93,255,.09);color:#b8ceff;font-size:14px;font-weight:750}.rg-kavelyo__gallery{background:#0a1128}.rg-kavelyo__gallery-grid{max-width:1200px;margin:0 auto;display:grid;gap:18px}.rg-kavelyo__frame--wide{aspect-ratio:16/8.8}.rg-kavelyo__audience{max-width:1120px;margin:0 auto;padding:90px 28px;display:grid;grid-template-columns:.95fr 1.05fr;gap:70px;align-items:center}.rg-kavelyo__audience-list{display:flex;gap:9px;flex-wrap:wrap}.rg-kavelyo__pricing{padding:90px 28px;background:linear-gradient(180deg,#0a1128,#070d20)}.rg-kavelyo__pricing-head{max-width:1120px;margin:0 auto 38px}.rg-kavelyo__pricing-head>p{max-width:760px;margin:16px 0 0;color:rgba(255,255,255,.66);font-size:17px;line-height:1.7}.rg-kavelyo__pricing-grid{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(12,1fr);gap:14px}.rg-kavelyo__plan{position:relative;grid-column:span 4;padding:29px 24px;display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.12);border-radius:16px;background:#111936}.rg-kavelyo__plan:nth-child(n+4){grid-column:span 6}.rg-kavelyo__plan--featured{border-color:rgba(62,125,255,.72);box-shadow:0 24px 70px rgba(48,37,151,.22)}.rg-kavelyo__plan-label{width:max-content;margin-bottom:17px;padding:7px 9px;border-radius:999px;background:rgba(20,93,255,.2);color:#b8ceff;font-size:13px;font-weight:800}.rg-kavelyo__plan h3{margin:0;font-size:25px;letter-spacing:-.5px}.rg-kavelyo__plan-audience{min-height:76px;margin:12px 0 22px;color:rgba(255,255,255,.58);font-size:15px;line-height:1.6}.rg-kavelyo__plan-price{min-height:66px;display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap}.rg-kavelyo__plan-price strong{font-size:clamp(28px,3vw,38px);line-height:1}.rg-kavelyo__plan-price span{color:rgba(255,255,255,.5);font-size:14px}.rg-kavelyo__plan-annual{margin:9px 0 0;color:#ffbd7b;font-size:14px;font-weight:750}.rg-kavelyo__plan ul{margin:25px 0 28px;padding:20px 0 0;display:grid;gap:11px;border-top:1px solid rgba(255,255,255,.1);list-style:none}.rg-kavelyo__plan li{position:relative;padding-left:21px;color:rgba(255,255,255,.72);font-size:15px;line-height:1.45}.rg-kavelyo__plan li::before{content:"✓";position:absolute;left:0;color:#ff8a1f;font-weight:900}.rg-kavelyo__plan-cta{width:100%;margin-top:auto;text-align:center}.rg-kavelyo__pricing-notes{max-width:1200px;margin:18px auto 0;padding:21px 23px;border:1px solid rgba(255,138,31,.18);border-radius:14px;background:rgba(255,138,31,.05)}.rg-kavelyo__pricing-notes p{margin:0;color:rgba(255,255,255,.7);font-size:15px;line-height:1.65}.rg-kavelyo__pricing-notes p+p{margin-top:4px}.rg-kavelyo__pricing-notes small{display:block;margin-top:9px;color:rgba(255,255,255,.47);font-size:13px}.rg-kavelyo__cta{max-width:1120px;margin:28px auto 78px;padding:44px 38px;display:flex;align-items:center;justify-content:space-between;gap:45px;border:1px solid rgba(255,255,255,.12);border-radius:20px;background:#111936}.rg-kavelyo__cta>div{max-width:760px}.rg-kavelyo__cta h2{font-size:clamp(30px,4vw,46px)}.rg-kavelyo__cta p{margin:15px 0 0;color:rgba(255,255,255,.62);font-size:17px;line-height:1.65}.rg-kavelyo__cta>a{flex:0 0 auto}
.rg-kavelyo__desktop{padding:90px max(28px,calc((100vw - 1120px)/2));background:linear-gradient(180deg,#0a1128 0%,#070d20 100%);border-top:1px solid rgba(255,255,255,.08)}.rg-kavelyo__desktop-head{display:flex;align-items:flex-end;justify-content:space-between;gap:30px}.rg-kavelyo__desktop-head>div{max-width:760px}.rg-kavelyo__desktop h2{margin:12px 0 0;font-size:clamp(34px,4.5vw,54px);line-height:1.05;letter-spacing:-1.8px}.rg-kavelyo__desktop-version{flex:0 0 auto;padding:9px 12px;border:1px solid rgba(255,138,31,.28);border-radius:999px;background:rgba(255,138,31,.08);color:#ffbd7b;font-size:13px;font-weight:800}.rg-kavelyo__desktop-lead{max-width:820px;margin:24px 0 0;color:rgba(255,255,255,.67);font-size:17px;line-height:1.72}.rg-kavelyo__desktop-grid{margin-top:36px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.rg-kavelyo__desktop-card{min-height:310px;padding:28px;display:grid;grid-template-columns:82px minmax(0,1fr);grid-template-rows:1fr auto;gap:24px 22px;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.018))}.rg-kavelyo__desktop-icon{width:82px;height:82px;display:grid;place-items:center;border:1px solid rgba(62,125,255,.3);border-radius:18px;background:rgba(20,93,255,.1);color:#9ab9ff}.rg-kavelyo__desktop-icon svg{width:58px;height:58px;display:block}.rg-kavelyo__desktop-card>div:nth-child(2)>span{display:block;color:#78a6ff;font-size:12px;font-weight:800;line-height:1.45;text-transform:uppercase;letter-spacing:.7px}.rg-kavelyo__desktop-card h3{margin:10px 0 0;font-size:30px;letter-spacing:-.8px}.rg-kavelyo__desktop-card p{margin:7px 0 0;color:rgba(255,255,255,.62);font-size:15px}.rg-kavelyo__desktop-card button{grid-column:1/-1;width:100%;min-height:49px;padding:10px 16px;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.045);color:rgba(255,255,255,.5);font:inherit;font-size:14px;font-weight:750;cursor:not-allowed}.rg-kavelyo__desktop-note{margin:20px 0 0;color:rgba(255,255,255,.48);font-size:14px;line-height:1.65}
@media(max-width:980px){.rg-kavelyo__hero{grid-template-columns:1fr}.rg-kavelyo__hero-copy{max-width:760px}.rg-kavelyo__hero-visual{max-width:900px;transform:none}.rg-kavelyo__intro,.rg-kavelyo__impact,.rg-kavelyo__audience{grid-template-columns:1fr;gap:34px}.rg-kavelyo__hybrid{grid-template-columns:1fr}.rg-kavelyo__hybrid-copy{max-width:760px}.rg-kavelyo__capability-grid{grid-template-columns:1fr 1fr}.rg-kavelyo__plan,.rg-kavelyo__plan:nth-child(n+4){grid-column:span 6}.rg-kavelyo__cta{margin-inline:28px;align-items:flex-start;flex-direction:column}.rg-kavelyo__cta>a{align-self:stretch}}
@media(max-width:680px){.rg-kavelyo{padding-top:88px}.rg-kavelyo__hero{padding:42px 16px 58px;gap:34px}.rg-kavelyo__back{margin-bottom:29px}.rg-kavelyo__brand{gap:12px}.rg-kavelyo__brand>img{width:54px;height:54px}.rg-kavelyo__hero h1{font-size:56px;letter-spacing:-3px}.rg-kavelyo__brand p{font-size:14px}.rg-kavelyo__hero h2{font-size:34px}.rg-kavelyo__hero-copy>p{font-size:16px}.rg-kavelyo__hero-actions{flex-direction:column}.rg-kavelyo__hero-actions a{width:100%}.rg-kavelyo__hero-visual,.rg-kavelyo__frame{border-radius:12px}.rg-kavelyo__intro{padding:58px 18px}.rg-kavelyo__showcase,.rg-kavelyo__beyond,.rg-kavelyo__gallery{padding:64px 16px}.rg-kavelyo__section-head{text-align:left}.rg-kavelyo__section-head>p{font-size:16px}.rg-kavelyo__hybrid{padding:64px 18px;gap:30px}.rg-kavelyo__mode-list article{grid-template-columns:1fr;gap:5px}.rg-kavelyo__capabilities{padding:64px 18px}.rg-kavelyo__capability-grid{grid-template-columns:1fr}.rg-kavelyo__impact,.rg-kavelyo__audience{padding:64px 18px}.rg-kavelyo__desktop{padding:64px 18px}.rg-kavelyo__desktop-head{align-items:flex-start;flex-direction:column;gap:18px}.rg-kavelyo__desktop-version{white-space:normal}.rg-kavelyo__desktop-grid{grid-template-columns:1fr}.rg-kavelyo__desktop-card{min-height:0;padding:22px;grid-template-columns:64px minmax(0,1fr);gap:20px 16px}.rg-kavelyo__desktop-icon{width:64px;height:64px;border-radius:14px}.rg-kavelyo__desktop-icon svg{width:46px;height:46px}.rg-kavelyo__desktop-card>div:nth-child(2)>span{font-size:10px;overflow-wrap:anywhere}.rg-kavelyo__desktop-card h3{font-size:26px}.rg-kavelyo__desktop-card button{white-space:normal}.rg-kavelyo__pricing{padding:64px 16px}.rg-kavelyo__plan,.rg-kavelyo__plan:nth-child(n+4){grid-column:span 12}.rg-kavelyo__plan-audience{min-height:0}.rg-kavelyo__cta{margin:22px 18px 58px;padding:30px 22px}.rg-kavelyo__cta>a{width:100%;text-align:center}}
@media(max-width:980px){.rg-kavelyo__knowledge{grid-template-columns:1fr}.rg-kavelyo__knowledge-copy{max-width:760px}}
@media(max-width:680px){.rg-kavelyo__knowledge,.rg-kavelyo__meetings{padding:64px 18px}.rg-kavelyo__meeting-flow{grid-template-columns:1fr}.rg-kavelyo__document-preview{padding:18px}.rg-kavelyo__document-heading,.rg-kavelyo__document-preview dl{align-items:flex-start;flex-direction:column}.rg-kavelyo__document-body{min-height:180px;grid-template-columns:92px 1fr;gap:12px}.rg-kavelyo__meeting-summary{align-items:stretch;flex-direction:column}.rg-kavelyo__meeting-summary i{width:1px;height:16px;margin:auto}}
@media(prefers-reduced-motion:reduce){.rg-kavelyo *{scroll-behavior:auto!important;transition:none!important}.rg-kavelyo__hero-visual{transform:none}}
`;
