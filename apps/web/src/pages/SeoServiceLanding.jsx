import { Link, useLocation } from "react-router-dom";
import SEO from "../components/SEO.jsx";

const SITE_URL = "https://www.ronnagroup.net";

const PAGES = {
  "/creation-site-web-abidjan": {
    eyebrow: "Ronna Web · Abidjan",
    title: "Création de site web professionnel à Abidjan",
    description: "Ronna Group conçoit des sites web professionnels, rapides et adaptés au mobile pour les entreprises et institutions à Abidjan et en Côte d’Ivoire.",
    lead: "Un site utile doit expliquer clairement votre activité, rassurer vos prospects et faciliter la prise de contact. Nous vous accompagnons du cadrage à la mise en ligne.",
    audience: "Entreprises, PME, associations, institutions et porteurs de projet qui souhaitent construire ou moderniser leur présence en ligne.",
    deliverables: ["Site vitrine ou institutionnel", "Boutique en ligne et catalogue", "Architecture des contenus et expérience mobile", "Référencement technique et mesure des performances", "Formation, maintenance et évolutions"],
    steps: [["01", "Cadrer", "Objectifs, publics, contenus, fonctionnalités et indicateurs."], ["02", "Concevoir", "Structure, interface et parcours adaptés aux usages mobiles."], ["03", "Développer", "Intégration, tests, optimisation et sécurisation."], ["04", "Mettre en ligne", "Déploiement, mesure, formation et accompagnement."]],
    faqs: [["Combien coûte la création d’un site web à Abidjan ?", "Le budget dépend du nombre de pages, des contenus et des fonctionnalités. Une estimation personnalisée est proposée après un premier cadrage."], ["Le site sera-t-il adapté aux téléphones ?", "Oui. Les interfaces sont conçues et vérifiées pour les principaux formats mobiles, tablettes et ordinateurs."], ["Pouvez-vous reprendre un site existant ?", "Oui. Nous pouvons auditer l’existant, conserver les contenus utiles et organiser une refonte progressive."]],
    service: "RONNA_WEB",
  },
  "/developpement-application-web-mobile": {
    eyebrow: "Ronna Développement",
    title: "Développement d’applications web et mobiles à Abidjan",
    description: "Applications web, mobiles et solutions métier sur mesure pour digitaliser les opérations des entreprises en Côte d’Ivoire.",
    lead: "Nous transformons un besoin opérationnel en application claire, sécurisée et évolutive : portail, outil métier, plateforme client ou produit numérique.",
    audience: "Organisations qui veulent automatiser un processus, centraliser des informations, améliorer un service ou lancer un produit numérique.",
    deliverables: ["Applications web et mobiles", "Portails clients et espaces privés", "Logiciels métier et tableaux de bord", "API et intégrations avec vos outils", "Déploiement, maintenance et accompagnement"],
    steps: [["01", "Comprendre", "Utilisateurs, processus, contraintes et résultat attendu."], ["02", "Prioriser", "Fonctionnalités essentielles et feuille de route réaliste."], ["03", "Construire", "Développement par étapes avec démonstrations régulières."], ["04", "Déployer", "Tests, mise en service, transfert et suivi."]],
    faqs: [["Développez-vous des applications Android et iPhone ?", "Oui. Le choix de la technologie dépend des usages, des fonctionnalités et du budget du projet."], ["Peut-on commencer par une première version ?", "Oui. Une version initiale ciblée permet de tester rapidement les fonctions prioritaires avant d’investir dans la suite."], ["Assurez-vous la maintenance ?", "Oui. Le suivi peut couvrir la supervision, les corrections, la sécurité et les évolutions fonctionnelles."]],
    service: "RONNA_DEVELOPPEMENT",
  },
  "/transformation-digitale-cote-ivoire": {
    eyebrow: "Conseil & transformation",
    title: "Accompagnement en transformation digitale en Côte d’Ivoire",
    description: "Ronna Group accompagne les entreprises ivoiriennes dans leur stratégie numérique, leur organisation et la mise en œuvre de solutions utiles.",
    lead: "La transformation digitale ne commence pas par un outil. Elle commence par les priorités de l’organisation, les besoins des équipes et les résultats à améliorer.",
    audience: "Dirigeants et équipes qui souhaitent structurer leur présence numérique, moderniser leurs opérations ou piloter un projet de transformation.",
    deliverables: ["Diagnostic des pratiques et outils", "Feuille de route numérique priorisée", "Cadrage et gouvernance de projet", "Choix et déploiement des solutions", "Formation et conduite du changement"],
    steps: [["01", "Diagnostiquer", "État des lieux, irritants, risques et opportunités."], ["02", "Décider", "Priorités, budget, responsabilités et indicateurs."], ["03", "Déployer", "Mise en œuvre progressive des solutions retenues."], ["04", "Ancrer", "Formation, adoption, mesure et amélioration continue."]],
    faqs: [["Par où commencer une transformation digitale ?", "Un diagnostic court permet d’identifier les problèmes prioritaires et les améliorations qui créent rapidement de la valeur."], ["Intervenez-vous auprès des PME ?", "Oui. La démarche est adaptée aux ressources, aux contraintes et au niveau de maturité de chaque structure."], ["Pouvez-vous accompagner nos équipes ?", "Oui. L’accompagnement peut inclure ateliers, formation, documentation et suivi des indicateurs."]],
    service: "RONNA_CONSEIL_MANAGEMENT",
  },
  "/production-audiovisuelle-abidjan": {
    eyebrow: "Ronna Studio · Abidjan",
    title: "Production audiovisuelle et contenus vidéo à Abidjan",
    description: "Capsules vidéo, interviews, podcasts et contenus professionnels produits à Abidjan par Ronna Studio, l’univers média de Ronna Group.",
    lead: "Nous concevons des formats simples, cohérents avec votre image et adaptés à vos canaux : réseaux sociaux, site internet, événement ou communication interne.",
    audience: "Entreprises, marques, associations, institutions et événements qui veulent produire des contenus vidéo ou audio professionnels.",
    deliverables: ["Capsules et interviews", "Podcasts audio et vidéo", "Couverture et contenus événementiels", "Habillage, montage et déclinaisons courtes", "Organisation de la collecte et livraison des médias"],
    steps: [["01", "Préparer", "Message, format, intervenants, lieux et calendrier."], ["02", "Produire", "Captation organisée selon les usages de diffusion."], ["03", "Monter", "Sélection, rythme, habillage, son et validation."], ["04", "Livrer", "Exports adaptés aux plateformes et archivage organisé."]],
    faqs: [["Quels formats vidéo réalisez-vous ?", "Nous produisons notamment des capsules, interviews, témoignages, podcasts et contenus courts pour les réseaux sociaux."], ["Pouvez-vous couvrir un événement ?", "Oui. Le dispositif est défini selon le programme, les lieux, les livrables et le délai souhaité."], ["Prenez-vous en charge le montage ?", "Oui. Le montage, l’habillage et les versions adaptées aux différents canaux peuvent être inclus."]],
    service: "RONNA_TV",
  },
};

export default function SeoServiceLanding() {
  const { pathname } = useLocation();
  const page = PAGES[pathname] || PAGES["/creation-site-web-abidjan"];
  const canonical = `${SITE_URL}${pathname}`;
  const contact = `/contact?service=${page.service}&subject=${encodeURIComponent(page.title)}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    description: page.description,
    url: canonical,
    areaServed: [{ "@type": "City", name: "Abidjan" }, { "@type": "Country", name: "Côte d’Ivoire" }],
    provider: { "@type": "Organization", name: "Ronna Group", url: SITE_URL },
    hasOfferCatalog: { "@type": "OfferCatalog", name: page.title, itemListElement: page.deliverables.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) },
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      serviceSchema,
      { "@type": "FAQPage", mainEntity: page.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    ],
  };

  return (
    <>
      <SEO title={page.title} description={page.description} canonical={canonical} structuredData={structuredData} />
      <main className="rg-seo-service">
        <header className="rg-seo-service__hero">
          <div><span>{page.eyebrow}</span><h1>{page.title}</h1><p>{page.lead}</p><div className="rg-seo-service__actions"><Link to={contact}>Parler de votre projet →</Link><Link to="/realisations">Voir nos réalisations</Link></div></div>
          <aside><strong>Pour qui ?</strong><p>{page.audience}</p><small>Abidjan · Côte d’Ivoire</small></aside>
        </header>

        <section className="rg-seo-service__section">
          <div className="rg-seo-service__heading"><span>Prestations</span><h2>Un accompagnement du besoin à la mise en service</h2></div>
          <div className="rg-seo-service__deliverables">{page.deliverables.map((item, index) => <article key={item}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item}</h3></article>)}</div>
        </section>

        <section className="rg-seo-service__section rg-seo-service__section--soft">
          <div className="rg-seo-service__heading"><span>Méthode</span><h2>Des étapes claires et visibles</h2></div>
          <div className="rg-seo-service__steps">{page.steps.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="rg-seo-service__section">
          <div className="rg-seo-service__heading"><span>Questions fréquentes</span><h2>Les réponses avant de démarrer</h2></div>
          <div className="rg-seo-service__faq">{page.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
          <div className="rg-seo-service__cta"><div><span>Votre besoin est spécifique ?</span><h2>Décrivons ensemble le bon point de départ.</h2></div><Link to={contact}>Demander un échange →</Link></div>
        </section>
      </main>
      <style>{`
        .rg-seo-service{min-height:100vh;padding-top:86px;color:#fff;background:#030a1a}.rg-seo-service *{box-sizing:border-box}.rg-seo-service a{text-decoration:none}.rg-seo-service__hero{max-width:1200px;margin:0 auto;padding:92px 28px 74px;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(280px,.6fr);gap:70px;align-items:end}.rg-seo-service__hero>div>span,.rg-seo-service__heading>span,.rg-seo-service__cta span{color:#83a8ff;font-size:11px;font-weight:900;letter-spacing:1.5px;text-transform:uppercase}.rg-seo-service__hero h1{max-width:850px;margin:12px 0 22px;font-size:clamp(42px,6.5vw,76px);line-height:1;letter-spacing:-2.7px}.rg-seo-service__hero>div>p{max-width:760px;margin:0;color:rgba(255,255,255,.7);font-size:17px;line-height:1.75}.rg-seo-service__actions{margin-top:30px;display:flex;gap:10px;flex-wrap:wrap}.rg-seo-service__actions a,.rg-seo-service__cta>a{padding:14px 18px;border:1px solid rgba(255,255,255,.14);border-radius:999px;color:#fff;font-size:13px;font-weight:850}.rg-seo-service__actions a:first-child,.rg-seo-service__cta>a{background:#1f4fd8}.rg-seo-service__hero aside{padding:28px;border:1px solid rgba(255,255,255,.11);border-radius:24px;background:rgba(255,255,255,.035)}.rg-seo-service__hero aside strong{font-size:13px}.rg-seo-service__hero aside p{color:rgba(255,255,255,.66);font-size:14px;line-height:1.7}.rg-seo-service__hero aside small{color:#83a8ff}.rg-seo-service__section{padding:82px max(28px,calc((100vw - 1144px)/2))}.rg-seo-service__section--soft{background:rgba(255,255,255,.025);border-block:1px solid rgba(255,255,255,.07)}.rg-seo-service__heading{max-width:750px}.rg-seo-service__heading h2{margin:10px 0 0;font-size:clamp(30px,4.5vw,50px);line-height:1.08;letter-spacing:-1.5px}.rg-seo-service__deliverables{margin-top:38px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-top:1px solid rgba(255,255,255,.11)}.rg-seo-service__deliverables article{min-height:170px;padding:24px 18px 20px 0;border-right:1px solid rgba(255,255,255,.08)}.rg-seo-service__deliverables article+article{padding-left:18px}.rg-seo-service__deliverables span,.rg-seo-service__steps span{color:#6f97f5;font-size:11px;font-weight:900}.rg-seo-service__deliverables h3{margin:50px 0 0;font-size:17px;line-height:1.4}.rg-seo-service__steps{margin-top:38px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.rg-seo-service__steps article{padding:24px;border:1px solid rgba(255,255,255,.1);border-radius:20px;background:rgba(3,10,26,.52)}.rg-seo-service__steps h3{margin:36px 0 10px;font-size:20px}.rg-seo-service__steps p,.rg-seo-service__faq p{margin:0;color:rgba(255,255,255,.6);font-size:13.5px;line-height:1.7}.rg-seo-service__faq{max-width:900px;margin-top:36px}.rg-seo-service__faq details{padding:20px 0;border-top:1px solid rgba(255,255,255,.1)}.rg-seo-service__faq summary{cursor:pointer;font-size:17px;font-weight:800}.rg-seo-service__faq p{margin-top:12px;max-width:760px}.rg-seo-service__cta{margin-top:70px;padding:34px;display:flex;justify-content:space-between;align-items:center;gap:28px;border:1px solid rgba(91,132,235,.3);border-radius:25px;background:linear-gradient(120deg,rgba(31,79,216,.22),rgba(255,255,255,.025))}.rg-seo-service__cta h2{max-width:700px;margin:8px 0 0;font-size:clamp(25px,3.4vw,38px)}.rg-seo-service__cta>a{flex:0 0 auto}
        @media(max-width:850px){.rg-seo-service__hero{grid-template-columns:1fr;gap:30px;padding-top:62px}.rg-seo-service__deliverables{grid-template-columns:repeat(2,1fr)}.rg-seo-service__steps{grid-template-columns:repeat(2,1fr)}.rg-seo-service__cta{align-items:flex-start;flex-direction:column}}
        @media(max-width:560px){.rg-seo-service__hero{padding:45px 18px 58px}.rg-seo-service__hero h1{font-size:42px;letter-spacing:-1.7px}.rg-seo-service__section{padding:62px 18px}.rg-seo-service__deliverables,.rg-seo-service__steps{grid-template-columns:1fr}.rg-seo-service__deliverables article,.rg-seo-service__deliverables article+article{min-height:auto;padding:20px 0;border-right:0;border-bottom:1px solid rgba(255,255,255,.08)}.rg-seo-service__deliverables h3{margin:20px 0 0}.rg-seo-service__cta{padding:25px}}
      `}</style>
    </>
  );
}
