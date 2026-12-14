import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const siteUrl = "https://www.ronnagroup.net";
const defaultImage = `${siteUrl}/favicon.PNG`;

const pages = [
  ["groupe", "Ronna Group à Abidjan | Vision et expertise numérique", "Découvrez Ronna Group, entreprise ivoirienne de solutions numériques, développement web et mobile, conseil et accompagnement de projets à Abidjan."],
  ["services", "Services numériques à Abidjan | Ronna Group", "Sites web, applications, communication digitale, production média, audit, sécurité, formation et conseil pour les entreprises en Côte d’Ivoire."],
  ["actualites", "Actualités numériques en Côte d’Ivoire | Ronna Group", "Conseils, projets et actualités sur le numérique, l’innovation et la transformation des organisations en Côte d’Ivoire."],
  ["actualite-detail", "Actualité numérique | Ronna Group", "Retrouvez les analyses, conseils et actualités de Ronna Group sur le numérique et l’innovation en Côte d’Ivoire."],
  ["realisations", "Réalisations digitales en Côte d’Ivoire | Ronna Group", "Découvrez les sites web, applications, plateformes et projets numériques réalisés par Ronna Group à Abidjan et en Côte d’Ivoire."],
  ["kavelyo", "Kavelyo — Logiciel complet de gestion de projet | Ronna Group", "Découvrez Kavelyo, le logiciel de gestion de projet de Ronna Group : planning, Gantt, Scrum, documentation de projet, comptes rendus, décisions, actions, budgets et risques."],
  ["bookin", "Bookin — Réservation et gestion d’activité | Ronna Group", "Découvrez Bookin, la plateforme Web de réservation et de gestion d’activité conçue par Ronna Group pour les professionnels de la beauté, du bien-être et des services."],
  ["realisation-detail", "Projet digital réalisé par Ronna Group", "Découvrez une réalisation de Ronna Group : site web, application ou solution numérique conçue pour répondre à un besoin concret."],
  ["fondation", "Fondation Ronna | Actions solidaires en Côte d’Ivoire", "Découvrez les actions de la Fondation Ronna en faveur de l’éducation, de la solidarité et de l’inclusion numérique en Côte d’Ivoire."],
  ["contact", "Contacter une agence digitale à Abidjan | Ronna Group", "Parlez de votre projet de site web, application, communication ou transformation digitale avec l’équipe Ronna Group à Abidjan."],
  ["outils", "Outils gratuits pour votre projet digital | Ronna Group", "Évaluez votre projet numérique avec les outils gratuits Ronna Group : audit, devis, cahier des charges, visibilité, ROI et plan de transformation."],
  ["audit-express", "Audit digital express gratuit | Ronna Group", "Obtenez un premier diagnostic gratuit de votre présence numérique et identifiez les priorités de votre entreprise."],
  ["devis-express", "Devis de site web et application à Abidjan | Ronna Group", "Estimez votre projet de site web, application ou plateforme numérique et transmettez votre besoin à Ronna Group."],
  ["cahier-des-charges", "Cahier des charges site web et application | Ronna Group", "Préparez gratuitement le cahier des charges de votre site web ou application avec Ronna Group."],
  ["diagnostic-visibilite", "Diagnostic de visibilité digitale | Ronna Group", "Évaluez gratuitement la visibilité en ligne de votre entreprise et recevez des priorités d’amélioration concrètes."],
  ["calculateur-roi", "Calculateur de ROI digital | Ronna Group", "Estimez le retour sur investissement potentiel de votre projet numérique et comparez plusieurs scénarios."],
  ["plan-transformation", "Plan de transformation digitale | Ronna Group", "Générez une feuille de route numérique priorisée pour la transformation digitale de votre entreprise."],
  ["mentions-legales", "Mentions légales | Ronna Group", "Mentions légales et informations relatives au site officiel de Ronna Group."],
  ["conditions-utilisation", "Conditions d’utilisation | Ronna Group", "Conditions d’utilisation des services Ronna Group et de Kavelyo, notamment pour les projets, réunions, décisions, actions et documents."],
  ["politique-confidentialite", "Politique de confidentialité | Ronna Group", "Politique de confidentialité de Ronna Group relative aux comptes, services, projets, réunions, décisions, actions et documents."],
  ["gboro-privacy", "Politique de confidentialité de GBORO | Ronna Group", "Politique de confidentialité de l’application GBORO : données techniques, notifications, prestataires et droits des utilisateurs."],
  ["gboro-terms", "Conditions d’utilisation de GBORO | Ronna Group", "Conditions d’utilisation de l’application GBORO : accès, informations sportives, notifications, propriété intellectuelle et responsabilité."],
  ["creation-site-web-abidjan", "Création de site web à Abidjan | Ronna Group", "Ronna Group conçoit des sites web professionnels, rapides et adaptés au mobile pour les entreprises et institutions à Abidjan et en Côte d’Ivoire."],
  ["developpement-application-web-mobile", "Développement d’applications à Abidjan | Ronna Group", "Applications web, mobiles et solutions métier sur mesure pour digitaliser les opérations des entreprises en Côte d’Ivoire."],
  ["transformation-digitale-cote-ivoire", "Transformation digitale en Côte d’Ivoire | Ronna Group", "Ronna Group accompagne les entreprises ivoiriennes dans leur stratégie numérique, leur organisation et la mise en œuvre de solutions utiles."],
  ["production-audiovisuelle-abidjan", "Production audiovisuelle à Abidjan | Ronna Studio", "Capsules vidéo, interviews, podcasts et contenus professionnels produits à Abidjan par Ronna Studio, l’univers média de Ronna Group."],
];

const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function injectMeta(html, { title, description, canonical, robots = "index,follow" }) {
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const safeCanonical = escapeHtml(canonical);
  const tags = `
    <meta name="description" content="${safeDescription}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${safeCanonical}" />
    <meta property="og:locale" content="fr_CI" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Ronna Group" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDescription}" />
    <meta property="og:url" content="${safeCanonical}" />
    <meta property="og:image" content="${defaultImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDescription}" />`;
  const fallbackContent = `<main data-static-seo="true"><h1>${safeTitle}</h1><p>${safeDescription}</p><p><a href="/contact">Contacter Ronna Group</a></p></main>`;

  const cleanHtml = html
    .replace(/\s*<meta name="(?:description|robots|twitter:card|twitter:title|twitter:description)"[^>]*\/>/g, "")
    .replace(/\s*<meta property="(?:og:locale|og:type|og:site_name|og:title|og:description|og:url|og:image)"[^>]*\/>/g, "")
    .replace(/\s*<link rel="canonical"[^>]*\/>/g, "");

  return cleanHtml
    .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
    .replace("</head>", `${tags}\n  </head>`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${fallbackContent}</div>`);
}

const seoDir = path.join(dist, "seo");
fs.mkdirSync(seoDir, { recursive: true });

for (const [slug, title, description] of pages) {
  const canonicalSlug = slug === "actualite-detail"
    ? "actualites"
    : slug === "realisation-detail"
      ? "realisations"
      : slug === "kavelyo"
        ? "realisations/kavelyo"
        : slug === "bookin"
          ? "realisations/bookin"
        : slug === "gboro-privacy"
          ? "gboro/privacy"
        : slug === "gboro-terms"
          ? "gboro/terms"
        : slug;
  const canonical = `${siteUrl}/${canonicalSlug}`;
  fs.writeFileSync(path.join(seoDir, `${slug}.html`), injectMeta(template, { title, description, canonical }));
}

fs.writeFileSync(
  path.join(seoDir, "noindex.html"),
  injectMeta(template, {
    title: "Administration | Ronna Group",
    description: "Espace privé d’administration Ronna Group.",
    canonical: `${siteUrl}/admin`,
    robots: "noindex,nofollow,noarchive",
  }),
);

console.log(`${pages.length} pages SEO statiques générées.`);
