import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import s1 from "../assets/brands/services/ronnastudio.jpg";
import s2 from "../assets/brands/services/web.PNG";
import s3 from "../assets/brands/services/tv.PNG";
import s4 from "../assets/brands/services/dev.PNG";
import s5 from "../assets/brands/services/audit.PNG";
import s6 from "../assets/brands/services/sec.PNG";
import s7 from "../assets/brands/services/digital.PNG";
import s8 from "../assets/brands/services/cons-optimized.jpg";
import SEO from "../components/SEO.jsx";
import { usePresence } from "../hooks/usePresence.js";

const SERVICES = [
  {
    id: "ronna-digital", code: "RONNA_DIGITAL", category: "Communication numérique", title: "Ronna Digital", image: s1,
    promise: "Construire une présence numérique cohérente et pilotable.",
    description: "Nous structurons votre communication, vos contenus et vos canaux pour rendre votre organisation plus visible et plus lisible.",
    bullets: ["Diagnostic de présence", "Stratégie éditoriale et contenus", "Accompagnement et pilotage"],
    idealFor: "Organisations qui veulent professionnaliser leur communication numérique.", cta: "Parler de votre présence digitale",
  },
  {
    id: "ronna-web", code: "RONNA_WEB", category: "Sites & plateformes", title: "Ronna Web", image: s2,
    promise: "Transformer votre présence en ligne en outil de confiance et de conversion.",
    description: "Nous concevons des sites institutionnels et des plateformes rapides, accessibles et adaptés aux usages mobiles.",
    bullets: ["Cadrage et architecture des contenus", "Conception et développement", "SEO technique et mise en ligne"],
    idealFor: "Entreprises, associations et institutions ayant besoin d’un site professionnel.", cta: "Construire votre site",
  },
  {
    id: "ronna-tv", code: "RONNA_TV", category: "Média & podcast", title: "Ronna TV", image: s3,
    promise: "Donner une forme claire et professionnelle à vos prises de parole.",
    description: "Nous accompagnons la création de capsules, podcasts et formats médias adaptés à vos publics et à vos canaux.",
    bullets: ["Conception de formats", "Production et habillage", "Salon podcast et diffusion multicanale"],
    idealFor: "Marques et organisations qui souhaitent produire des contenus réguliers.", cta: "Préparer votre production média",
  },
  {
    id: "ronna-developpement", code: "RONNA_DEVELOPPEMENT", category: "Solutions métier", title: "Ronna Développement", image: s4,
    promise: "Concevoir un produit numérique adapté à vos opérations.",
    description: "Applications web et mobiles, API et outils internes développés à partir des besoins réels de vos équipes.",
    bullets: ["Cadrage fonctionnel", "Développement web, mobile et API", "Tests, déploiement et accompagnement"],
    idealFor: "Structures qui veulent digitaliser un processus ou lancer un produit.", cta: "Cadrer votre application",
  },
  {
    id: "ronna-audit", code: "RONNA_AUDIT", category: "Diagnostic", title: "Ronna Audit", image: s5,
    promise: "Comprendre l’existant avant d’investir dans les améliorations.",
    description: "Nous analysons les outils, pratiques et risques afin de proposer des priorités compréhensibles et réalisables.",
    bullets: ["Collecte et analyse", "Constats et risques", "Recommandations et plan d’actions"],
    idealFor: "Organisations qui ont besoin d’une vision indépendante de leur situation.", cta: "Demander un diagnostic",
  },
  {
    id: "ronna-securite", code: "RONNA_SECURITE", category: "Prévention", title: "Ronna Sécurité", image: s6,
    promise: "Réduire les risques par des mesures adaptées à votre contexte.",
    description: "Nous renforçons les bonnes pratiques, la protection des accès et la sensibilisation des équipes.",
    bullets: ["Évaluation des pratiques", "Prévention et durcissement", "Sensibilisation des utilisateurs"],
    idealFor: "Équipes qui manipulent des données et des outils numériques au quotidien.", cta: "Renforcer votre protection",
  },
  {
    id: "ronna-formation", code: "RONNA_FORMATION", category: "Compétences", title: "Ronna Formation", image: s7,
    promise: "Faire progresser les équipes avec une formation directement applicable.",
    description: "Des parcours ciblés, des ateliers et du coaching construits autour des outils et méthodes réellement utilisés.",
    bullets: ["Analyse du besoin", "Ateliers et formations ciblées", "Coaching et supports pratiques"],
    idealFor: "Organisations qui souhaitent structurer une montée en compétence.", cta: "Construire une formation",
  },
  {
    id: "ronna-conseil-management", code: "RONNA_CONSEIL_MANAGEMENT", category: "Organisation & pilotage", title: "Ronna Conseil & Management", image: s8,
    promise: "Transformer une intention en feuille de route pilotable.",
    description: "Nous aidons à cadrer les projets, organiser les responsabilités et installer des méthodes de suivi adaptées.",
    bullets: ["Cadrage et feuille de route", "Organisation et gouvernance", "Pilotage et accompagnement"],
    idealFor: "Dirigeants et équipes qui doivent structurer ou relancer un projet.", cta: "Structurer votre projet",
  },
];

function ServiceCard({ item, onOpen }) {
  const navigate = useNavigate();
  const subject = `Demande — ${item.title}`;
  return (
    <article id={item.id} className="rg-service-card">
      <div className="rg-service-card__visual">
        <img src={item.image} alt={`Identité visuelle du service ${item.title}`} loading="lazy" decoding="async" />
      </div>
      <div className="rg-service-card__content">
        <div className="rg-service-card__head">
          <div>
            <div style={styles.kicker}>{item.category}</div>
            <h2 style={styles.title}>{item.title}</h2>
          </div>
          <span aria-hidden="true">{item.title.replace("Ronna ", "").slice(0, 2).toUpperCase()}</span>
        </div>
        <p style={styles.promise}>{item.promise}</p>
        <ul className="rg-service-card__highlights">
          {item.bullets.slice(0, 2).map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
        <div className="rg-service-card__actions">
          <button type="button" className="rg-service-card__details" onClick={() => onOpen(item)} aria-label={`Voir les détails de ${item.title}`}>Voir les détails</button>
          <button type="button" className="rg-service-card__request" onClick={() => navigate(`/contact?service=${item.code}&subject=${encodeURIComponent(subject)}`)} aria-label={`Demander un échange pour ${item.title}`}>Nous contacter</button>
        </div>
      </div>
    </article>
  );
}

function ServiceModal({ item, open, onClose }) {
  const navigate = useNavigate();
  const { mounted, active } = usePresence(open);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKeyDown = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  if (!mounted || !item) return null;
  const current = item;
  return createPortal(
    <div className={`rg-modal-layer${active ? " is-open" : ""}`} style={styles.overlay} role="dialog" aria-modal="true" aria-label={`Détails de ${current.title}`} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="rg-modal-card" style={styles.modal}>
        <div style={styles.modalTop}>
          <div><div style={styles.kicker}>{current.category}</div><h2 style={styles.modalTitle}>{current.title}</h2></div>
          <button ref={closeRef} type="button" onClick={onClose} style={styles.closeBtn} aria-label="Fermer">×</button>
        </div>
        <p style={styles.modalPromise}>{current.promise}</p>
        <p style={styles.desc}>{current.description}</p>
        <strong style={styles.smallTitle}>Ce que nous pouvons prendre en charge</strong>
        <ul style={styles.bullets}>{current.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        <p style={styles.ideal}><strong>Idéal pour :</strong> {current.idealFor}</p>
        <button type="button" style={styles.modalCta} onClick={() => navigate(`/contact?service=${current.code}&subject=${encodeURIComponent(`Demande — ${current.title}`)}`)}>{current.cta}</button>
      </div>
    </div>,
    document.body
  );
}

export default function Services() {
  const [activeService, setActiveService] = useState(null);
  const [serviceOpen, setServiceOpen] = useState(false);
  const openService = (item) => {
    setActiveService(item);
    setServiceOpen(true);
  };
  return (
    <>
      <SEO title="Services numériques à Abidjan" description="Sites web, applications, communication digitale, production média, audit, sécurité, formation et conseil pour les entreprises en Côte d’Ivoire." canonical="https://www.ronnagroup.net/services" />
      <main style={styles.page}>
        <header style={styles.hero}>
          <div style={styles.heroInner}>
            <div style={styles.heroKicker}>Nos services</div>
            <h1 style={styles.heroTitle}>Une expertise adaptée à chaque étape de votre projet</h1>
            <p style={styles.heroText}>Du diagnostic à la réalisation, RONNA GROUP rassemble des compétences complémentaires pour vous donner un interlocuteur clair et un accompagnement structuré.</p>
            <div style={styles.principles}>
              <span>Cadrage clair</span><span>Exécution par étapes</span><span>Suivi après livraison</span>
            </div>
          </div>
        </header>

        <section style={styles.section}>
          <div className="rg-services-grid">{SERVICES.map((item) => <ServiceCard key={item.id} item={item} onOpen={openService} />)}</div>
        </section>

        <section style={styles.finalCta}>
          <div><div style={styles.heroKicker}>Vous hésitez entre plusieurs services ?</div><h2 style={styles.finalTitle}>Décrivez simplement votre besoin</h2><p style={styles.heroText}>Nous vous aiderons à identifier le bon point de départ et à cadrer la suite.</p></div>
          <Link to="/contact" style={styles.finalLink}>Parler à l’équipe</Link>
        </section>
        <ServiceModal item={activeService} open={serviceOpen} onClose={() => setServiceOpen(false)} />
      </main>
      <style>{css}</style>
    </>
  );
}

const styles = {
  page: { paddingTop: 92, paddingBottom: 80, minHeight: "100vh" },
  hero: { borderBottom: "1px solid rgba(255,255,255,.08)" },
  heroInner: { maxWidth: 1100, margin: "0 auto", padding: "54px 18px 38px", textAlign: "center" },
  heroKicker: { fontSize: 12, letterSpacing: 1.6, textTransform: "uppercase", color: "rgba(95,183,255,.92)", fontWeight: 900 },
  heroTitle: { maxWidth: 850, margin: "12px auto 0", fontSize: "clamp(32px,5vw,52px)", lineHeight: 1.08, letterSpacing: -1 },
  heroText: { maxWidth: 760, margin: "15px auto 0", color: "rgba(255,255,255,.72)", fontSize: 16, lineHeight: 1.75 },
  principles: { display: "flex", justifyContent: "center", gap: 9, flexWrap: "wrap", marginTop: 22 },
  section: { maxWidth: 1200, margin: "0 auto", padding: "28px 18px 0" },
  kicker: { fontSize: 11, letterSpacing: 1.4, textTransform: "uppercase", color: "rgba(95,183,255,.9)", fontWeight: 900 },
  title: { margin: "6px 0 0", fontSize: 21, lineHeight: 1.15 }, promise: { margin: "17px 0 0", fontSize: 15, lineHeight: 1.55, color: "rgba(255,255,255,.8)" },
  desc: { margin: "10px 0 0", color: "rgba(255,255,255,.72)", lineHeight: 1.7 },
  deliverables: { marginTop: 18, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,.08)" }, smallTitle: { fontSize: 13 },
  bullets: { margin: "9px 0 0", paddingLeft: 19, color: "rgba(255,255,255,.75)", lineHeight: 1.7 },
  ideal: { margin: "14px 0 0", color: "rgba(255,255,255,.68)", lineHeight: 1.6, fontSize: 14 },
  overlay: { position: "fixed", inset: 0, zIndex: 200, padding: 18, background: "rgba(0,0,0,.78)", display: "grid", placeItems: "center" },
  modal: { width: "min(620px,100%)", maxHeight: "90vh", overflowY: "auto", padding: "clamp(20px,4vw,34px)", borderRadius: 24, border: "1px solid rgba(255,255,255,.16)", background: "#071127", boxShadow: "0 30px 90px rgba(0,0,0,.55)" },
  modalTop: { display: "flex", justifyContent: "space-between", alignItems: "start", gap: 16 }, modalTitle: { margin: "7px 0 0", fontSize: 28 },
  closeBtn: { width: 40, height: 40, borderRadius: 999, border: "1px solid rgba(255,255,255,.14)", background: "rgba(255,255,255,.05)", color: "white", fontSize: 25, cursor: "pointer" },
  modalPromise: { margin: "18px 0 0", fontSize: 18, fontWeight: 800, lineHeight: 1.45 },
  modalCta: { marginTop: 8, padding: "11px 15px", borderRadius: 999, border: 0, background: "#1F4FD8", color: "white", fontWeight: 800, cursor: "pointer" },
  finalCta: { maxWidth: 1164, margin: "34px auto 0", padding: "clamp(22px,4vw,38px)", borderRadius: 26, border: "1px solid rgba(95,183,255,.2)", background: "linear-gradient(135deg,rgba(31,79,216,.18),rgba(255,255,255,.035))", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 22, flexWrap: "wrap" },
  finalTitle: { margin: "8px 0 0", fontSize: 28 }, finalLink: { padding: "12px 17px", borderRadius: 999, background: "white", color: "#071127", fontWeight: 900 },
};

const css = `
.rg-services-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.rg-service-card{min-width:0;min-height:300px;display:grid;grid-template-columns:150px minmax(0,1fr);overflow:hidden;border:1px solid rgba(255,255,255,.1);border-radius:22px;background:linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.022));transition:transform var(--rg-duration-interaction,180ms) var(--rg-ease-standard,cubic-bezier(.22,1,.36,1)),border-color var(--rg-duration-interaction,180ms) ease,background var(--rg-duration-interaction,180ms) ease}.rg-service-card:hover{transform:translateY(-3px);border-color:rgba(106,150,255,.3);background:linear-gradient(145deg,rgba(31,79,216,.12),rgba(255,255,255,.028))}.rg-service-card__visual{min-height:100%;padding:16px;display:grid;place-items:center;border-right:1px solid rgba(255,255,255,.08);background:rgba(3,10,26,.42)}.rg-service-card__visual img{width:100%;aspect-ratio:1;display:block;object-fit:contain;border-radius:18px;background:rgba(255,255,255,.96)}.rg-service-card__content{padding:24px 22px;display:flex;flex-direction:column}.rg-service-card__head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.rg-service-card__head>span{width:34px;height:34px;display:grid;place-items:center;flex:0 0 34px;border:1px solid rgba(111,151,255,.2);border-radius:10px;background:rgba(31,79,216,.1);color:#92b0ff;font-size:10px;font-weight:900;letter-spacing:.7px}.rg-service-card__highlights{margin:18px 0 0;padding:16px 0 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 14px;border-top:1px solid rgba(255,255,255,.08);list-style:none}.rg-service-card__highlights li{position:relative;padding-left:12px;color:rgba(255,255,255,.58);font-size:12px;line-height:1.45}.rg-service-card__highlights li::before{content:"";position:absolute;left:0;top:.55em;width:4px;height:4px;border-radius:50%;background:#6e94f5}.rg-service-card__actions{margin-top:auto;padding-top:22px;display:flex;gap:8px}.rg-service-card__actions button{min-height:40px;padding:10px 14px;border-radius:999px;color:#fff;font:inherit;font-size:12px;font-weight:800;cursor:pointer;transition:transform var(--rg-duration-interaction,180ms) var(--rg-ease-standard,cubic-bezier(.22,1,.36,1)),background var(--rg-duration-interaction,180ms) ease}.rg-service-card__actions button:active{transform:scale(.98)}.rg-service-card__details{border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.035)}.rg-service-card__request{border:1px solid rgba(80,119,235,.7);background:#1f4fd8}.rg-service-card__details:hover{background:rgba(255,255,255,.08)}.rg-service-card__request:hover{background:#2a58db}@media(max-width:900px){.rg-service-card{grid-template-columns:120px minmax(0,1fr)}.rg-service-card__highlights{grid-template-columns:1fr}}@media(max-width:680px){.rg-services-grid{grid-template-columns:1fr;gap:11px}.rg-service-card{min-height:0;grid-template-columns:92px minmax(0,1fr);border-radius:18px}.rg-service-card__visual{padding:12px}.rg-service-card__visual img{border-radius:14px}.rg-service-card__content{padding:18px 16px}.rg-service-card__head>span{display:none}.rg-service-card__highlights{display:none}.rg-service-card__actions{padding-top:18px}.rg-service-card__actions button{flex:1;padding-inline:10px}}@media(max-width:390px){.rg-service-card{grid-template-columns:76px minmax(0,1fr)}.rg-service-card__visual{padding:9px}.rg-service-card__content{padding:16px 13px}.rg-service-card__actions{flex-direction:column}.rg-service-card__actions button{width:100%}}@media(prefers-reduced-motion:reduce){.rg-service-card,.rg-service-card__actions button{transition:none}.rg-service-card:hover{transform:none}}
`;
