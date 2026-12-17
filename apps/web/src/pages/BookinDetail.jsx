import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

const BOOKIN_URL = "https://bookin.ronnagroup.net";
const BOOKIN_ONBOARDING_URL = `${BOOKIN_URL}/onboarding`;
const BOOKIN_LOGIN_URL = `${BOOKIN_URL}/connexion`;

const ASSETS = {
  home: "/realisations/bookin/bookin-accueil.jpg",
  dashboard: "/realisations/bookin/bookin-tableau-de-bord.jpg",
  booking: "/realisations/bookin/bookin-reservation.jpg",
  mobileLogin: "/realisations/bookin/bookin-mobile-connexion.jpg",
  mobileLaunch: "/realisations/bookin/bookin-mobile-demarrage.jpg",
};

const FEATURES = [
  "Page de réservation personnalisée",
  "Prestations, formules, prix et acomptes",
  "Agenda et disponibilités automatiques",
  "Fichier clients et historique",
  "Alertes et notifications",
  "WhatsApp et communications clients",
  "Revenus, dépenses et statistiques",
  "Programmes de fidélité",
  "Campagnes clients",
  "Stocks et réapprovisionnements",
  "Application Android de gestion",
  "Accès sécurisé à l’activité",
];

const PLANS = [
  {
    name: "Essentiel",
    tagline: "Réserver et organiser",
    price: "15 000 FCFA",
    annual: "150 000 FCFA par an",
    features: [
      "Page de réservation personnalisée",
      "Réservations et prestations illimitées",
      "Agenda et disponibilités automatiques",
      "Fichier clients et tableau de bord",
    ],
    cta: "Choisir Essentiel",
    url: `${BOOKIN_ONBOARDING_URL}?plan=essential`,
  },
  {
    name: "Pro",
    tagline: "Développer et piloter",
    price: "20 000 FCFA",
    annual: "200 000 FCFA par an",
    badge: "Le plus populaire",
    featured: true,
    features: [
      "Tout le forfait Essentiel",
      "Acompte et notifications WhatsApp",
      "Fidélité, revenus et dépenses",
      "Statistiques et exports détaillés",
    ],
    cta: "Choisir Pro",
    url: `${BOOKIN_ONBOARDING_URL}?plan=pro`,
  },
  {
    name: "Business",
    tagline: "Automatiser et optimiser",
    price: "25 000 FCFA",
    annual: "250 000 FCFA par an",
    features: [
      "Tout le forfait Pro",
      "Assistant et relances automatiques",
      "Stocks et réapprovisionnements",
      "Rapports avancés et support prioritaire",
    ],
    cta: "Choisir Business",
    url: `${BOOKIN_ONBOARDING_URL}?plan=business`,
  },
];

const AUDIENCES = [
  "Beauté et coiffure",
  "Bien-être",
  "Coaching et formation",
  "Conseil et services professionnels",
  "Créateurs et photographes",
  "Prestations techniques",
  "Indépendants",
  "Petites équipes",
  "Toute autre activité sur rendez-vous",
];

const OPERATIONAL_CAPABILITIES = [
  {
    title: "Communications automatisées",
    description: "La boutique et la cliente restent informées à chaque étape utile du rendez-vous.",
    items: [
      "Nouvelle réservation transmise à la boutique",
      "Confirmation et rappels envoyés à la cliente",
      "Notifications d’annulation et de remboursement",
      "Suivi des statuts : envoyé, livré, lu ou échoué",
    ],
    note: "L’affichage du nom « Bookin » comme expéditeur WhatsApp reste soumis à la validation de Meta.",
  },
  {
    title: "Paiements et suivi financier",
    description: "Les mouvements utiles à l’activité restent lisibles depuis un même espace.",
    items: [
      "Suivi des acomptes et des abonnements",
      "Demandes, validation et enregistrement des remboursements",
      "Revenus, dépenses et statistiques",
    ],
    note: "Les reversements automatiques aux boutiques ne sont pas annoncés à ce stade : leur validation avec Jèko est en attente.",
  },
  {
    title: "Abonnements et codes promotionnels",
    description: "Bookin accompagne l’acquisition et le suivi commercial sans alourdir la gestion.",
    items: [
      "Forfait mensuel ou annuel et essai de 30 jours sans carte bancaire",
      "Réduction fixe ou en pourcentage, limitée dans le temps",
      "Contrôle de la validité et du nombre d’utilisations",
      "Suivi des échéances d’abonnement",
    ],
  },
  {
    title: "Sécurité et confiance",
    description: "Des protections discrètes encadrent les accès et les opérations sensibles.",
    items: [
      "Double authentification pour l’administration",
      "CAPTCHA et protection contre les abus",
      "Déconnexion automatique après inactivité",
      "Séparation sécurisée des données de chaque boutique",
      "Journalisation des opérations sensibles",
    ],
  },
];

const ADMIN_CAPABILITIES = [
  "Validation des boutiques",
  "Gestion des boutiques et abonnements",
  "Suivi financier et codes promotionnels",
  "Supervision des communications",
  "Gestion des incidents et intégrations",
  "Journal de sécurité",
];

function BookinLogo({ label = "Logo Bookin" }) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={label}>
      <rect width="64" height="64" rx="18" fill="#1f1f22" />
      <path d="M18 17h26a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7H31L21 52v-8h-3a7 7 0 0 1-7-7V24a7 7 0 0 1 7-7Z" fill="#fff" />
      <path d="m23 31 6 6 12-14" fill="none" stroke="#1f1f22" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
      <circle cx="43" cy="20" r="6" fill="#9c8cff" />
    </svg>
  );
}

export default function BookinDetail() {
  return (
    <>
      <SEO
        title="Bookin — Réservation et gestion d’activité | Ronna Group"
        description="Découvrez Bookin, la plateforme de réservation et de gestion conçue par Ronna Group : agenda, communications automatisées, paiements, abonnements, fidélité et sécurité."
        canonical="https://www.ronnagroup.net/realisations/bookin"
        image={ASSETS.home}
        type="website"
        keywords="Bookin, plateforme de réservation, gestion de rendez-vous, agenda professionnel, réservation beauté, gestion d’activité, Ronna Group"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Bookin",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web browser",
          url: BOOKIN_URL,
          image: "https://www.ronnagroup.net/realisations/bookin/bookin-accueil.jpg",
          description: "Plateforme Web de réservation et de gestion d’activité conçue par Ronna Group pour les professionnels travaillant sur rendez-vous.",
          featureList: [
            "Réservation en ligne et agenda professionnel",
            "Communications et rappels automatisés",
            "Suivi des acomptes et remboursements",
            "Abonnements et codes promotionnels",
            "Fichier clients, fidélité et statistiques",
            "Administration sécurisée des boutiques",
          ],
          creator: { "@type": "Organization", name: "Ronna Group", url: "https://www.ronnagroup.net" },
        }}
      />

      <main className="rg-bookin">
        <section className="rg-bookin__hero">
          <div className="rg-bookin__hero-copy">
            <Link className="rg-bookin__back" to="/realisations">Toutes les réalisations</Link>
            <span className="rg-bookin__eyebrow">SaaS · Réservation · Gestion d’activité</span>
            <div className="rg-bookin__brand"><BookinLogo /><div><h1>Bookin</h1><p>Chaque rendez-vous compte.</p></div></div>
            <h2>Les réservations qui font avancer votre activité.</h2>
            <p>
              Bookin réunit la réservation en ligne, l’agenda, les clientes, les prestations,
              les disponibilités et le suivi de l’activité dans une expérience simple, pensée
              pour les professionnels qui travaillent sur rendez-vous.
            </p>
            <div className="rg-bookin__hero-actions">
              <a href={BOOKIN_ONBOARDING_URL} target="_blank" rel="noreferrer">Essayer Bookin gratuitement</a>
              <a className="is-secondary" href={BOOKIN_LOGIN_URL} target="_blank" rel="noreferrer">Se connecter à Bookin</a>
              <a className="is-tertiary" href="#produit">Découvrir la solution</a>
            </div>
            <span className="rg-bookin__online"><i /> Plateforme Web disponible en ligne</span>
          </div>
          <figure className="rg-bookin__hero-visual">
            <img src={ASSETS.home} alt="Page de présentation de Bookin avec aperçu de l’espace de réservation et de gestion d’activité" width="2200" height="1193" fetchpriority="high" />
          </figure>
        </section>

        <section className="rg-bookin__product" id="produit">
          <div><span className="rg-bookin__eyebrow">Le produit</span><h2>De la réservation cliente au pilotage quotidien.</h2></div>
          <div className="rg-bookin__product-copy">
            <p>Une boutique crée son espace, renseigne son identité et prépare les informations utiles à son activité.</p>
            <p>Elle configure ensuite ses prestations, leurs durées, leurs tarifs, les acomptes éventuels et ses horaires.</p>
            <p>Un lien public peut alors être partagé afin que les clientes consultent les prestations et demandent un créneau disponible.</p>
            <strong>Bookin est conçu, développé et édité par Ronna Group.</strong>
          </div>
        </section>

        <section className="rg-bookin__booking">
          <div className="rg-bookin__section-head">
            <span className="rg-bookin__eyebrow">Parcours de réservation</span>
            <h2>Choisir une prestation, trouver un créneau, réserver.</h2>
            <p>La page publique accompagne la cliente de la découverte de la boutique jusqu’au choix d’un rendez-vous.</p>
          </div>
          <figure className="rg-bookin__frame rg-bookin__frame--booking">
            <img src={ASSETS.booking} alt="Page publique Bookin montrant la sélection d’une prestation et le calendrier des dates disponibles" width="2200" height="1084" loading="lazy" />
          </figure>
          <div className="rg-bookin__journey">
            <article><h3>Découvrir</h3><p>Identité de la boutique et prestations proposées.</p></article>
            <article><h3>Composer</h3><p>Choix d’une ou plusieurs prestations selon le besoin.</p></article>
            <article><h3>Planifier</h3><p>Date et créneau calculés à partir des disponibilités.</p></article>
            <article><h3>Confirmer</h3><p>Récapitulatif clair avant l’envoi de la demande.</p></article>
          </div>
        </section>

        <section className="rg-bookin__dashboard">
          <div className="rg-bookin__dashboard-copy">
            <span className="rg-bookin__eyebrow">Espace professionnel</span>
            <h2>L’essentiel de l’activité, dès l’ouverture de l’application.</h2>
            <p>Le tableau de bord regroupe les rendez-vous du jour, les demandes à confirmer, les acomptes suivis et les clientes enregistrées.</p>
            <ul><li>Premiers réglages guidés</li><li>Accès direct aux actions prioritaires</li><li>Vue synthétique de l’activité</li></ul>
          </div>
          <figure className="rg-bookin__frame"><img src={ASSETS.dashboard} alt="Tableau de bord professionnel Bookin avec configuration initiale, indicateurs d’activité et prochains rendez-vous" width="2200" height="1193" loading="lazy" /></figure>
        </section>

        <section className="rg-bookin__operations">
          <div className="rg-bookin__section-head rg-bookin__section-head--light">
            <span className="rg-bookin__eyebrow">Agenda et réservations</span>
            <h2>Chaque demande rejoint immédiatement le bon planning.</h2>
            <p>Bookin rassemble le traitement des demandes, l’agenda et l’ajout manuel de rendez-vous dans le même espace de travail.</p>
          </div>
          <div className="rg-bookin__operations-grid">
            <article><span>Demandes</span><h3>À confirmer</h3><p>Les nouvelles demandes restent visibles jusqu’à leur traitement par la boutique.</p></article>
            <article><span>Rendez-vous</span><h3>Confirmés et terminés</h3><p>Le statut permet de suivre la progression du rendez-vous dans l’activité quotidienne.</p></article>
            <article><span>Agenda</span><h3>Vue mensuelle</h3><p>Le planning facilite la lecture des jours ouverts, fermés et des rendez-vous prévus.</p></article>
            <article><span>Ajout direct</span><h3>Nouvelle réservation</h3><p>Un rendez-vous reçu autrement peut être ajouté manuellement au planning.</p></article>
          </div>
        </section>

        <section className="rg-bookin__relations">
          <article>
            <span className="rg-bookin__eyebrow">Gestion des clientes</span>
            <h2>Une relation cliente mieux organisée.</h2>
            <p>Les fiches clientes réunissent les informations utiles, l’historique des rendez-vous et les notes privées de la boutique. L’accès à WhatsApp facilite les échanges sans être présenté comme une automatisation complète.</p>
          </article>
          <article>
            <span className="rg-bookin__eyebrow">Prestations et disponibilités</span>
            <h2>La boutique garde la maîtrise de son temps.</h2>
            <p>Chaque prestation peut préciser une durée, un tarif et un acompte éventuel. Les horaires, disponibilités propres, pauses et fermetures exceptionnelles structurent les créneaux proposés.</p>
          </article>
        </section>

        <section className="rg-bookin__features">
          <div className="rg-bookin__section-head"><span className="rg-bookin__eyebrow">Fonctionnalités</span><h2>Un espace unique pour organiser l’activité.</h2></div>
          <div className="rg-bookin__feature-grid">{FEATURES.map((feature) => <article key={feature}><i aria-hidden="true" /><h3>{feature}</h3></article>)}</div>
        </section>

        <section className="rg-bookin__capabilities">
          <div className="rg-bookin__section-head rg-bookin__section-head--light">
            <span className="rg-bookin__eyebrow">Pilotage et confiance</span>
            <h2>Communiquer, encaisser et suivre sans perdre le fil.</h2>
            <p>Quatre piliers réunissent les opérations essentielles, du message envoyé à la lecture financière de l’activité.</p>
          </div>
          <div className="rg-bookin__capability-grid">
            {OPERATIONAL_CAPABILITIES.map((capability) => (
              <article key={capability.title}>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <ul>{capability.items.map((item) => <li key={item}>{item}</li>)}</ul>
                {capability.note && <small>{capability.note}</small>}
              </article>
            ))}
          </div>
        </section>

        <section className="rg-bookin__platform">
          <div className="rg-bookin__platform-copy">
            <span className="rg-bookin__eyebrow">Administration Bookin</span>
            <h2>Une plateforme pilotée par Ronna Group.</h2>
            <p>L’équipe Ronna Group dispose d’un espace dédié à la qualité de service, au suivi des opérations et à l’accompagnement des boutiques.</p>
            <ul>{ADMIN_CAPABILITIES.map((capability) => <li key={capability}>{capability}</li>)}</ul>
          </div>
          <aside className="rg-bookin__platform-panel" aria-label="Principes de supervision Bookin">
            <BookinLogo label="Bookin, plateforme pilotée par Ronna Group" />
            <strong>Supervision responsable</strong>
            <p>La présentation publique reste volontairement générale : aucune donnée personnelle, aucun identifiant et aucun détail de sécurité exploitable ne sont exposés.</p>
          </aside>
        </section>

        <section className="rg-bookin__themes">
          <div className="rg-bookin__section-head">
            <span className="rg-bookin__eyebrow">Modes jour et nuit</span>
            <h2>Une expérience lisible selon le contexte.</h2>
            <p>Les captures réelles illustrent l’espace de gestion clair et l’accès mobile sombre, sans interface reconstituée.</p>
          </div>
          <div className="rg-bookin__theme-grid">
            <figure>
              <div className="rg-bookin__theme-media rg-bookin__theme-media--desktop"><img src={ASSETS.dashboard} alt="Interface claire du tableau de bord Bookin pour la gestion quotidienne d’une boutique" width="2200" height="1193" loading="lazy" /></div>
              <figcaption><strong>Mode jour</strong><span>Tableau de bord Web lumineux et structuré.</span></figcaption>
            </figure>
            <figure>
              <div className="rg-bookin__theme-media rg-bookin__theme-media--mobile"><img src={ASSETS.mobileLogin} alt="Interface sombre de connexion sécurisée à l’application mobile Bookin" width="738" height="1600" loading="lazy" /></div>
              <figcaption><strong>Mode nuit</strong><span>Accès mobile sombre, sobre et contrasté.</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="rg-bookin__mobile">
          <div className="rg-bookin__mobile-gallery">
            <figure>
              <img src={ASSETS.mobileLaunch} alt="Écran de démarrage de l’application mobile Bookin" width="738" height="1600" loading="lazy" />
            </figure>
            <figure>
              <img src={ASSETS.mobileLogin} alt="Écran de connexion sécurisé de l’application mobile Bookin" width="738" height="1600" loading="lazy" />
            </figure>
          </div>
          <div>
            <span className="rg-bookin__eyebrow">Expérience mobile</span>
            <h2>L’activité reste accessible, même en déplacement.</h2>
            <p>La plateforme Web constitue l’accès actuellement disponible. Une application Android est en préparation pour accompagner les professionnels dans leur quotidien mobile.</p>
            <strong>Application Android en préparation</strong>
            <small>Une version iPhone est envisagée ultérieurement. Aucun téléchargement mobile n’est proposé à ce stade.</small>
          </div>
        </section>

        <section className="rg-bookin__audience">
          <div>
            <span className="rg-bookin__eyebrow">Pour qui ?</span>
            <h2>Pensé pour les activités qui vivent au rythme des rendez-vous.</h2>
            <p>Bookin s’adapte à toute personne, entreprise ou équipe qui reçoit des clients sur rendez-vous, quel que soit son secteur d’activité.</p>
          </div>
          <div className="rg-bookin__audience-list">
            {AUDIENCES.map((audience) => (
              <span className={audience === "Toute autre activité sur rendez-vous" ? "is-open" : undefined} key={audience}>{audience}</span>
            ))}
          </div>
        </section>

        <section className="rg-bookin__pricing" id="forfaits">
          <div className="rg-bookin__pricing-head">
            <span className="rg-bookin__eyebrow">Forfaits Bookin</span>
            <h2>Des forfaits adaptés à chaque activité.</h2>
            <p>Choisissez les outils utiles aujourd’hui et faites évoluer votre espace au rythme de votre activité.</p>
          </div>
          <div className="rg-bookin__pricing-grid">
            {PLANS.map((plan) => (
              <article className={`rg-bookin__plan${plan.featured ? " rg-bookin__plan--featured" : ""}`} key={plan.name}>
                <div className="rg-bookin__plan-head">
                  {plan.badge && <span className="rg-bookin__plan-badge">{plan.badge}</span>}
                  <h3>{plan.name}</h3>
                  <p>{plan.tagline}</p>
                </div>
                <div className="rg-bookin__plan-price">
                  <strong>{plan.price}</strong>
                  <span>par mois</span>
                </div>
                <p className="rg-bookin__plan-annual">{plan.annual}</p>
                <ul>
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <a href={plan.url} target="_blank" rel="noreferrer">{plan.cta}</a>
              </article>
            ))}
          </div>
          <div className="rg-bookin__pricing-banner">
            <div className="rg-bookin__pricing-benefits" aria-label="Avantages de l’essai Bookin">
              <span>30 jours offerts</span>
              <span>Sans carte bancaire</span>
              <span>Sans engagement</span>
            </div>
            <a href={BOOKIN_ONBOARDING_URL} target="_blank" rel="noreferrer">Créer mon espace Bookin</a>
          </div>
        </section>

        <section className="rg-bookin__cta">
          <div><span className="rg-bookin__eyebrow">Organisez la suite</span><h2>Transformez chaque demande en rendez-vous bien organisé.</h2><p>Créez votre espace, configurez vos prestations et partagez votre lien de réservation.</p></div>
          <div className="rg-bookin__cta-actions">
            <a href={BOOKIN_ONBOARDING_URL} target="_blank" rel="noreferrer">Créer mon espace Bookin</a>
            <a href={BOOKIN_LOGIN_URL} target="_blank" rel="noreferrer">Se connecter à Bookin</a>
          </div>
        </section>
      </main>
      <style>{css}</style>
    </>
  );
}

const css = `
.rg-bookin{--violet:#7160e8;--violet-soft:#b8adff;--ink:#141416;--paper:#f7f7f5;min-height:100vh;padding-top:110px;overflow:hidden;background:#080d1d;color:#fff}.rg-bookin *{box-sizing:border-box;min-width:0}.rg-bookin a{text-decoration:none}.rg-bookin__eyebrow{display:block;color:var(--violet-soft);font-size:12px;font-weight:900;letter-spacing:1.5px;text-transform:uppercase}.rg-bookin__hero{max-width:1280px;margin:0 auto;padding:68px 28px 86px;display:grid;grid-template-columns:minmax(360px,.8fr) minmax(0,1.2fr);gap:48px;align-items:center}.rg-bookin__back{display:inline-flex;margin-bottom:34px;color:rgba(255,255,255,.62);font-size:14px;font-weight:750}.rg-bookin__brand{margin:18px 0 8px;display:flex;align-items:center;gap:15px}.rg-bookin__brand>svg{width:64px;height:64px;flex:0 0 auto}.rg-bookin__brand h1{margin:0;font-size:clamp(58px,7vw,88px);line-height:.9;letter-spacing:-4px}.rg-bookin__brand p{margin:10px 0 0;color:var(--violet-soft);font-size:15px;font-weight:800}.rg-bookin__hero h2{max-width:580px;margin:28px 0 17px;font-size:clamp(32px,4vw,50px);line-height:1.04;letter-spacing:-1.8px}.rg-bookin__hero-copy>p{max-width:590px;margin:0;color:rgba(255,255,255,.68);font-size:17px;line-height:1.72}.rg-bookin__hero-actions{margin-top:29px;display:flex;gap:10px;flex-wrap:wrap}.rg-bookin__hero-actions a,.rg-bookin__cta-actions a{min-height:48px;padding:0 20px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.14);border-radius:999px;background:var(--violet);color:#fff;font-size:14px;font-weight:850}.rg-bookin__hero-actions .is-secondary,.rg-bookin__hero-actions .is-tertiary,.rg-bookin__cta-actions a:last-child{background:rgba(255,255,255,.04)}.rg-bookin__hero-actions .is-tertiary{color:rgba(255,255,255,.72)}.rg-bookin__online{margin-top:20px;display:flex;align-items:center;gap:9px;color:rgba(255,255,255,.61);font-size:13px}.rg-bookin__online i{width:7px;height:7px;border-radius:50%;background:#55c88a;box-shadow:0 0 0 5px rgba(85,200,138,.11)}.rg-bookin__hero-visual,.rg-bookin__frame{margin:0;overflow:hidden;border:1px solid rgba(255,255,255,.12);border-radius:22px;background:#fff;box-shadow:0 30px 90px rgba(0,0,0,.34)}.rg-bookin__hero-visual{aspect-ratio:1.62}.rg-bookin__hero-visual img,.rg-bookin__frame img{width:100%;height:100%;display:block;object-fit:cover}.rg-bookin__product{padding:86px max(28px,calc((100vw - 1120px)/2));display:grid;grid-template-columns:.9fr 1.1fr;gap:80px;background:var(--paper);color:var(--ink)}.rg-bookin__product .rg-bookin__eyebrow,.rg-bookin__operations .rg-bookin__eyebrow{color:#594bc4}.rg-bookin h2{margin:12px 0 0;font-size:clamp(34px,4.5vw,54px);line-height:1.05;letter-spacing:-1.8px}.rg-bookin__product-copy{display:grid;gap:13px}.rg-bookin__product-copy p{margin:0;color:#65656f;font-size:16px;line-height:1.75}.rg-bookin__product-copy strong{margin-top:8px;padding-top:17px;border-top:1px solid #dedee2;color:#252529;font-size:14px}.rg-bookin__booking,.rg-bookin__features{padding:90px 28px;background:#0d1326}.rg-bookin__section-head{max-width:820px;margin:0 auto 36px;text-align:center}.rg-bookin__section-head>p{max-width:680px;margin:16px auto 0;color:rgba(255,255,255,.62);font-size:16px;line-height:1.7}.rg-bookin__frame--booking{max-width:1200px;aspect-ratio:2.03;margin:0 auto}.rg-bookin__journey{max-width:1200px;margin:16px auto 0;display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.rg-bookin__journey article{padding:21px 19px;border:1px solid rgba(255,255,255,.09);border-radius:14px;background:rgba(255,255,255,.035)}.rg-bookin__journey h3{margin:0 0 8px;font-size:17px}.rg-bookin__journey p{margin:0;color:rgba(255,255,255,.57);font-size:13px;line-height:1.55}.rg-bookin__dashboard{max-width:1200px;margin:0 auto;padding:90px 28px;display:grid;grid-template-columns:minmax(320px,.75fr) minmax(0,1.25fr);gap:52px;align-items:center}.rg-bookin__dashboard-copy>p{margin:18px 0 0;color:rgba(255,255,255,.64);font-size:16px;line-height:1.72}.rg-bookin__dashboard-copy ul{margin:25px 0 0;padding:0;display:grid;gap:10px;list-style:none}.rg-bookin__dashboard-copy li{padding:11px 0;border-bottom:1px solid rgba(255,255,255,.09);color:rgba(255,255,255,.73);font-size:14px}.rg-bookin__dashboard-copy li::before{content:"";width:7px;height:7px;margin-right:10px;display:inline-block;border-radius:50%;background:var(--violet)}.rg-bookin__dashboard .rg-bookin__frame{aspect-ratio:1.84}.rg-bookin__operations{padding:90px max(28px,calc((100vw - 1120px)/2));background:var(--paper);color:var(--ink)}.rg-bookin__section-head--light>p{color:#6b6b75}.rg-bookin__operations-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.rg-bookin__operations-grid article{min-height:210px;padding:28px;border:1px solid #dedee4;border-radius:17px;background:#fff}.rg-bookin__operations-grid span{color:#6656da;font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase}.rg-bookin__operations-grid h3{margin:35px 0 11px;font-size:24px}.rg-bookin__operations-grid p{margin:0;color:#686873;font-size:15px;line-height:1.65}.rg-bookin__relations{max-width:1120px;margin:0 auto;padding:90px 28px;display:grid;grid-template-columns:1fr 1fr;gap:14px}.rg-bookin__relations article{padding:34px;border:1px solid rgba(255,255,255,.1);border-radius:19px;background:rgba(255,255,255,.035)}.rg-bookin__relations h2{font-size:clamp(30px,3.7vw,45px)}.rg-bookin__relations p{margin:17px 0 0;color:rgba(255,255,255,.62);font-size:15px;line-height:1.75}.rg-bookin__feature-grid{max-width:1120px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.rg-bookin__feature-grid article{min-height:112px;padding:20px;display:flex;align-items:flex-start;gap:13px;border:1px solid rgba(255,255,255,.09);border-radius:14px;background:rgba(255,255,255,.03)}.rg-bookin__feature-grid i{width:11px;height:11px;flex:0 0 auto;margin-top:4px;border:3px solid var(--violet);border-radius:50%}.rg-bookin__feature-grid h3{margin:0;font-size:15px;line-height:1.45}.rg-bookin__mobile{padding:90px max(28px,calc((100vw - 1050px)/2));display:grid;grid-template-columns:300px 1fr;gap:70px;align-items:center;background:var(--paper);color:var(--ink)}.rg-bookin__mobile .rg-bookin__eyebrow{color:#594bc4}.rg-bookin__phone{width:250px;height:460px;margin:auto;padding:15px;border:8px solid #202024;border-radius:38px;background:#fff;box-shadow:0 25px 70px rgba(20,20,22,.18)}.rg-bookin__phone>span{width:78px;height:18px;margin:0 auto 30px;display:block;border-radius:999px;background:#202024}.rg-bookin__phone>div{height:360px;padding:24px;display:grid;align-content:start;gap:18px;border-radius:24px;background:linear-gradient(155deg,#eeeaff,#fbfbfa)}.rg-bookin__phone svg{width:54px;height:54px}.rg-bookin__phone i{height:54px;border:1px solid #dedbea;border-radius:13px;background:#fff}.rg-bookin__mobile>div:last-child>p{margin:19px 0 0;color:#65656f;font-size:16px;line-height:1.75}.rg-bookin__mobile strong{width:max-content;margin-top:23px;padding:10px 12px;display:block;border:1px solid #cfc9ff;border-radius:999px;background:#eeeaff;color:#4c40af;font-size:13px}.rg-bookin__mobile small{max-width:620px;margin-top:13px;display:block;color:#81818a;font-size:13px;line-height:1.6}.rg-bookin__audience{max-width:1120px;margin:0 auto;padding:90px 28px;display:grid;grid-template-columns:.95fr 1.05fr;gap:65px;align-items:center}.rg-bookin__audience>div:first-child>p{margin:20px 0 0;color:rgba(255,255,255,.64);font-size:16px;line-height:1.7}.rg-bookin__audience-list{display:flex;gap:9px;flex-wrap:wrap}.rg-bookin__audience-list span{padding:10px 13px;border:1px solid rgba(113,96,232,.28);border-radius:999px;background:rgba(113,96,232,.1);color:#cec7ff;font-size:13px;font-weight:750}.rg-bookin__audience-list .is-open{border-color:rgba(184,173,255,.7);background:var(--violet);color:#fff;box-shadow:0 12px 32px rgba(113,96,232,.24)}.rg-bookin__cta{max-width:1120px;margin:0 auto 78px;padding:44px 38px;display:flex;align-items:center;justify-content:space-between;gap:45px;border:1px solid rgba(255,255,255,.11);border-radius:22px;background:linear-gradient(135deg,#171d35,#10162b)}.rg-bookin__cta>div:first-child{max-width:700px}.rg-bookin__cta h2{font-size:clamp(30px,4vw,46px)}.rg-bookin__cta p{margin:15px 0 0;color:rgba(255,255,255,.62);font-size:16px;line-height:1.65}.rg-bookin__cta-actions{flex:0 0 auto;display:grid;gap:9px}.rg-bookin__cta-actions a{white-space:nowrap}.rg-bookin a:focus-visible{outline:3px solid var(--violet-soft);outline-offset:4px}
.rg-bookin__capabilities{padding:90px max(28px,calc((100vw - 1120px)/2));background:var(--paper);color:var(--ink)}.rg-bookin__capabilities .rg-bookin__eyebrow{color:#594bc4}.rg-bookin__capability-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.rg-bookin__capability-grid article{padding:28px;border:1px solid #dedee4;border-radius:18px;background:#fff;box-shadow:0 18px 45px rgba(20,20,22,.05)}.rg-bookin__capability-grid h3{margin:0;font-size:24px;letter-spacing:-.4px}.rg-bookin__capability-grid p{margin:11px 0 0;color:#686873;font-size:15px;line-height:1.65}.rg-bookin__capability-grid ul{margin:20px 0 0;padding:18px 0 0;display:grid;gap:9px;border-top:1px solid #e5e5e8;list-style:none}.rg-bookin__capability-grid li{position:relative;padding-left:20px;color:#34343b;font-size:14px;line-height:1.5}.rg-bookin__capability-grid li::before{content:"";position:absolute;left:1px;top:.58em;width:7px;height:7px;border-radius:50%;background:var(--violet)}.rg-bookin__capability-grid small{margin-top:18px;padding:12px 13px;display:block;border-radius:11px;background:#f1efff;color:#5b527f;font-size:13px;line-height:1.55}
.rg-bookin__platform{padding:86px max(28px,calc((100vw - 1120px)/2));display:grid;grid-template-columns:minmax(0,1.2fr) minmax(300px,.8fr);gap:52px;align-items:center;background:#0b1123}.rg-bookin__platform-copy>p{max-width:680px;margin:18px 0 0;color:rgba(255,255,255,.64);font-size:16px;line-height:1.72}.rg-bookin__platform-copy ul{margin:27px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;list-style:none}.rg-bookin__platform-copy li{padding:13px 15px;border:1px solid rgba(255,255,255,.09);border-radius:11px;background:rgba(255,255,255,.035);color:rgba(255,255,255,.78);font-size:14px;line-height:1.4}.rg-bookin__platform-panel{padding:32px;border:1px solid rgba(184,173,255,.24);border-radius:20px;background:linear-gradient(150deg,rgba(113,96,232,.18),rgba(255,255,255,.035))}.rg-bookin__platform-panel svg{width:58px;height:58px}.rg-bookin__platform-panel strong{margin-top:28px;display:block;font-size:23px}.rg-bookin__platform-panel p{margin:12px 0 0;color:rgba(255,255,255,.61);font-size:14px;line-height:1.7}
.rg-bookin__themes{padding:90px max(28px,calc((100vw - 1180px)/2));background:#0d1326}.rg-bookin__theme-grid{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(270px,.55fr);gap:16px;align-items:stretch}.rg-bookin__theme-grid figure{margin:0;padding:14px;display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.11);border-radius:20px;background:rgba(255,255,255,.035)}.rg-bookin__theme-media{overflow:hidden;display:grid;place-items:center;border-radius:14px}.rg-bookin__theme-media--desktop{aspect-ratio:1.84;background:#f7f7f5}.rg-bookin__theme-media--mobile{max-height:510px;background:#1f1f22}.rg-bookin__theme-media img{width:100%;height:100%;display:block;object-fit:cover}.rg-bookin__theme-media--mobile img{width:auto;max-width:100%;object-fit:contain}.rg-bookin__theme-grid figcaption{padding:18px 6px 6px;display:grid;gap:5px}.rg-bookin__theme-grid figcaption strong{font-size:18px}.rg-bookin__theme-grid figcaption span{color:rgba(255,255,255,.58);font-size:14px;line-height:1.5}
.rg-bookin__pricing{padding:90px 28px;background:linear-gradient(180deg,#080d1d,#0e1326)}
.rg-bookin__pricing-head{max-width:1120px;margin:0 auto 38px;text-align:center}.rg-bookin__pricing-head>p{max-width:720px;margin:16px auto 0;color:rgba(255,255,255,.66);font-size:17px;line-height:1.7}
.rg-bookin__pricing-grid{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:stretch}
.rg-bookin__plan{position:relative;padding:62px 26px 26px;display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.12);border-radius:20px;background:linear-gradient(160deg,rgba(255,255,255,.065),rgba(255,255,255,.025));box-shadow:0 20px 55px rgba(0,0,0,.15);transition:transform var(--motion-content) var(--motion-ease),border-color var(--motion-fast) var(--motion-ease),box-shadow var(--motion-content) var(--motion-ease)}
.rg-bookin__plan:hover{transform:translateY(-4px);border-color:rgba(184,173,255,.42);box-shadow:0 28px 70px rgba(0,0,0,.25)}.rg-bookin__plan--featured{border-color:rgba(156,140,255,.78);background:linear-gradient(155deg,rgba(113,96,232,.2),rgba(255,255,255,.035));box-shadow:0 28px 80px rgba(71,53,175,.23)}
.rg-bookin__plan-badge{position:absolute;top:18px;right:18px;padding:7px 10px;border:1px solid rgba(184,173,255,.32);border-radius:999px;background:rgba(113,96,232,.22);color:#ded9ff;font-size:13px;font-weight:850}.rg-bookin__plan-head h3{margin:0;font-size:29px;letter-spacing:-.6px}.rg-bookin__plan-head p{margin:9px 0 0;color:rgba(255,255,255,.6);font-size:16px;line-height:1.5}
.rg-bookin__plan-price{margin-top:28px;display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap}.rg-bookin__plan-price strong{font-size:clamp(29px,3vw,38px);line-height:1;letter-spacing:-1px}.rg-bookin__plan-price span{color:rgba(255,255,255,.52);font-size:14px}.rg-bookin__plan-annual{margin:10px 0 0;color:var(--violet-soft);font-size:15px;font-weight:800}
.rg-bookin__plan ul{margin:26px 0 28px;padding:22px 0 0;display:grid;gap:12px;border-top:1px solid rgba(255,255,255,.1);list-style:none}.rg-bookin__plan li{position:relative;padding-left:24px;color:rgba(255,255,255,.76);font-size:15px;line-height:1.5}.rg-bookin__plan li::before{content:"✓";position:absolute;left:0;color:var(--violet-soft);font-weight:950}.rg-bookin__plan>a,.rg-bookin__pricing-banner>a{min-height:50px;padding:0 20px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(184,173,255,.38);border-radius:999px;background:#fff;color:#17131f;font-size:15px;font-weight:900;text-align:center}.rg-bookin__plan>a{width:100%;margin-top:auto}.rg-bookin__plan--featured>a{background:var(--violet);color:#fff}
.rg-bookin__pricing-banner{max-width:1200px;margin:18px auto 0;padding:22px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px;border:1px solid rgba(184,173,255,.2);border-radius:18px;background:rgba(113,96,232,.08)}.rg-bookin__pricing-benefits{display:flex;align-items:center;gap:10px 22px;flex-wrap:wrap}.rg-bookin__pricing-benefits span{position:relative;padding-left:20px;color:rgba(255,255,255,.78);font-size:15px;font-weight:750}.rg-bookin__pricing-benefits span::before{content:"✓";position:absolute;left:0;color:var(--violet-soft);font-weight:950}.rg-bookin__pricing-banner>a{flex:0 0 auto;background:var(--violet);color:#fff}
.rg-bookin__mobile{padding-inline:max(28px,calc((100vw - 1120px)/2));grid-template-columns:minmax(380px,.9fr) minmax(0,1.1fr)}
.rg-bookin__mobile-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:center}
.rg-bookin__mobile-gallery figure{margin:0;overflow:hidden;border:1px solid #dedee4;border-radius:28px;background:#fff;box-shadow:0 24px 60px rgba(20,20,22,.14)}
.rg-bookin__mobile-gallery figure:first-child{transform:translateY(24px)}
.rg-bookin__mobile-gallery img{width:100%;height:auto;display:block}
@media(max-width:980px){.rg-bookin__hero,.rg-bookin__dashboard,.rg-bookin__platform{grid-template-columns:1fr}.rg-bookin__hero-copy,.rg-bookin__dashboard-copy{max-width:760px}.rg-bookin__product,.rg-bookin__audience{grid-template-columns:1fr;gap:34px}.rg-bookin__journey{grid-template-columns:1fr 1fr}.rg-bookin__theme-grid{grid-template-columns:1fr}.rg-bookin__theme-media--mobile{max-height:620px}.rg-bookin__pricing-grid{max-width:720px;grid-template-columns:1fr}.rg-bookin__pricing-banner{max-width:720px;align-items:flex-start;flex-direction:column}.rg-bookin__pricing-banner>a{width:100%}.rg-bookin__cta{margin-inline:28px;align-items:flex-start;flex-direction:column}.rg-bookin__cta-actions{width:100%;grid-template-columns:repeat(2,minmax(0,1fr))}.rg-bookin__cta-actions a{white-space:normal;text-align:center}}
@media(max-width:680px){.rg-bookin{padding-top:88px}.rg-bookin__hero{padding:42px 16px 58px;gap:34px}.rg-bookin__back{margin-bottom:28px}.rg-bookin__brand>svg{width:52px;height:52px}.rg-bookin__brand h1{font-size:56px;letter-spacing:-3px}.rg-bookin__hero h2{font-size:34px}.rg-bookin__hero-copy>p{font-size:16px}.rg-bookin__hero-actions{flex-direction:column}.rg-bookin__hero-actions a{width:100%}.rg-bookin__hero-visual,.rg-bookin__frame{border-radius:14px}.rg-bookin__product{padding:58px 18px}.rg-bookin__booking,.rg-bookin__features{padding:64px 16px}.rg-bookin__section-head{text-align:left}.rg-bookin__section-head>p{font-size:15px}.rg-bookin__frame--booking{aspect-ratio:1.2}.rg-bookin__frame--booking img{object-position:center;object-fit:cover}.rg-bookin__journey{grid-template-columns:1fr}.rg-bookin__dashboard{padding:64px 18px;gap:30px}.rg-bookin__operations{padding:64px 18px}.rg-bookin__operations-grid,.rg-bookin__relations,.rg-bookin__feature-grid,.rg-bookin__capability-grid{grid-template-columns:1fr}.rg-bookin__operations-grid article{min-height:0}.rg-bookin__relations{padding:64px 18px}.rg-bookin__relations article{padding:26px 22px}.rg-bookin__capabilities,.rg-bookin__platform,.rg-bookin__themes{padding:64px 18px}.rg-bookin__capability-grid article{padding:24px 21px}.rg-bookin__platform{gap:32px}.rg-bookin__platform-copy ul{grid-template-columns:1fr}.rg-bookin__platform-panel{padding:26px 22px}.rg-bookin__theme-grid figure{padding:10px}.rg-bookin__theme-media--mobile{max-height:500px}.rg-bookin__mobile{padding:64px 18px;grid-template-columns:1fr;gap:40px}.rg-bookin__phone{width:220px;height:410px}.rg-bookin__phone>div{height:310px}.rg-bookin__mobile strong{width:auto}.rg-bookin__audience{padding:64px 18px}.rg-bookin__cta{margin:0 18px 58px;padding:30px 22px}.rg-bookin__cta-actions{grid-template-columns:1fr}.rg-bookin__cta-actions a{width:100%}}
@media(max-width:680px){.rg-bookin__pricing{padding:64px 16px}.rg-bookin__pricing-head{text-align:left}.rg-bookin__plan{padding:58px 20px 22px}.rg-bookin__plan-badge{right:14px}.rg-bookin__pricing-banner{padding:22px 20px}.rg-bookin__pricing-benefits{align-items:flex-start;flex-direction:column}.rg-bookin__mobile{gap:56px}.rg-bookin__mobile-gallery{gap:10px}.rg-bookin__mobile-gallery figure{border-radius:20px}.rg-bookin__mobile-gallery figure:first-child{transform:translateY(16px)}}
@media(prefers-reduced-motion:reduce){.rg-bookin *{scroll-behavior:auto!important;transition:none!important}}
`;
