import { Link } from "react-router-dom";

const OBJECTIVES = [
  {
    icon: "build",
    category: "Créer et développer",
    title: "Lancer un site, une application ou un outil métier",
    description: "De l’idée à la mise en ligne, nous concevons une solution utile, fiable et adaptée aux usages de vos équipes.",
    services: [
      { name: "Ronna Développement", path: "/developpement-application-web-mobile" },
      { name: "Ronna Web", path: "/creation-site-web-abidjan" },
    ],
    contact: "/contact?service=RONNA_DEVELOPPEMENT&subject=Projet%20num%C3%A9rique",
  },
  {
    icon: "visibility",
    category: "Communiquer et gagner en visibilité",
    title: "Renforcer votre présence et mieux toucher vos publics",
    description: "Stratégie, contenus et formats médias sont réunis pour construire une communication cohérente et régulière.",
    services: [
      { name: "Ronna Digital", path: "/transformation-digitale-cote-ivoire" },
      { name: "Ronna TV", path: "/production-audiovisuelle-abidjan" },
    ],
    contact: "/contact?service=RONNA_DIGITAL&subject=Visibilit%C3%A9%20et%20communication",
  },
  {
    icon: "structure",
    category: "Structurer et faire progresser",
    title: "Mieux organiser vos projets et faire monter vos équipes en compétence",
    description: "Nous clarifions les priorités, les responsabilités et les méthodes, puis accompagnons leur appropriation.",
    services: [
      { name: "Ronna Conseil & Management", path: "/services#ronna-conseil-management" },
      { name: "Ronna Formation", path: "/services#ronna-formation" },
    ],
    contact: "/contact?service=RONNA_CONSEIL_MANAGEMENT&subject=Organisation%20et%20pilotage",
  },
  {
    icon: "protect",
    category: "Évaluer et protéger",
    title: "Comprendre vos risques et sécuriser vos pratiques numériques",
    description: "Un diagnostic lisible permet de prioriser les améliorations et de renforcer durablement votre organisation.",
    services: [
      { name: "Ronna Audit", path: "/services#ronna-audit" },
      { name: "Ronna Sécurité", path: "/services#ronna-securite" },
    ],
    contact: "/contact?service=RONNA_AUDIT&subject=Audit%20et%20s%C3%A9curit%C3%A9",
  },
];

function ObjectiveIcon({ name }) {
  const paths = {
    build: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 4v5m2 6 2-2 2 2" /></>,
    visibility: <><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.5" /></>,
    structure: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="9" y="14" width="6" height="6" rx="1" /><path d="M7 10v2h10v-2m-5 2v2" /></>,
    protect: <><path d="M12 3 5 6v5c0 4.4 2.9 8.2 7 10 4.1-1.8 7-5.6 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function ServicesBanners() {
  return (
    <section className="rg-home-objectives">
      <div className="rg-home-objectives__container">
        <div className="rg-home-objectives__head">
          <div>
            <span>Expertises</span>
            <h2>Partez de votre objectif, pas d’une liste de services</h2>
            <p>Identifiez le besoin qui ressemble au vôtre. Nous vous aidons ensuite à choisir le bon point de départ.</p>
          </div>
          <Link to="/services">Voir tous les services</Link>
        </div>

        <div className="rg-home-objectives__grid">
          {OBJECTIVES.map((objective) => (
            <article key={objective.category} className="rg-home-objective-card">
              <div className="rg-home-objective-card__icon"><ObjectiveIcon name={objective.icon} /></div>
              <div className="rg-home-objective-card__content">
                <span>{objective.category}</span>
                <h3>{objective.title}</h3>
                <p>{objective.description}</p>
                <div className="rg-home-objective-card__services" aria-label="Services associés">
                  {objective.services.map((service) => <Link key={service.name} to={service.path}>{service.name}</Link>)}
                </div>
                <Link className="rg-home-objective-card__contact" to={objective.contact}>Parler de ce besoin</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{css}</style>
    </section>
  );
}

const css = `
.rg-home-objectives{padding:72px 0;border-bottom:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,rgba(3,10,26,.66),rgba(3,10,26,.82))}.rg-home-objectives *{box-sizing:border-box;min-width:0}.rg-home-objectives__container{max-width:1200px;margin:0 auto;padding:0 18px}.rg-home-objectives__head{margin-bottom:28px;display:flex;align-items:end;justify-content:space-between;gap:28px}.rg-home-objectives__head>div{max-width:800px}.rg-home-objectives__head span{color:#79b9ff;font-size:11px;font-weight:900;letter-spacing:1.6px;text-transform:uppercase}.rg-home-objectives__head h2{margin:9px 0 0;font-size:clamp(31px,4vw,48px);line-height:1.05;letter-spacing:-1.5px}.rg-home-objectives__head p{max-width:720px;margin:14px 0 0;color:rgba(255,255,255,.64);font-size:16px;line-height:1.7}.rg-home-objectives__head>a{flex:0 0 auto;padding:11px 15px;border:1px solid rgba(255,255,255,.14);border-radius:999px;color:#fff;font-size:13px;font-weight:800;text-decoration:none}.rg-home-objectives__grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.rg-home-objective-card{min-height:340px;padding:28px;display:grid;grid-template-columns:52px minmax(0,1fr);gap:19px;border:1px solid rgba(255,255,255,.1);border-radius:22px;background:linear-gradient(145deg,rgba(255,255,255,.052),rgba(255,255,255,.018));transition:transform var(--motion-interaction,180ms) var(--motion-ease,cubic-bezier(.22,1,.36,1)),border-color var(--motion-interaction,180ms) ease}.rg-home-objective-card:hover{transform:translateY(-3px);border-color:rgba(99,145,255,.3)}.rg-home-objective-card__icon{width:52px;height:52px;display:grid;place-items:center;border:1px solid rgba(92,137,255,.28);border-radius:15px;background:rgba(31,79,216,.12);color:#7eb6ff}.rg-home-objective-card__icon svg{width:25px;height:25px}.rg-home-objective-card__content{display:flex;flex-direction:column}.rg-home-objective-card__content>span{color:#72b3fa;font-size:10px;font-weight:900;letter-spacing:1.35px;text-transform:uppercase}.rg-home-objective-card h3{max-width:470px;margin:9px 0 0;font-size:clamp(21px,2.4vw,29px);line-height:1.12;letter-spacing:-.6px}.rg-home-objective-card p{max-width:490px;margin:13px 0 0;color:rgba(255,255,255,.62);font-size:14px;line-height:1.65}.rg-home-objective-card__services{margin-top:20px;display:flex;gap:7px;flex-wrap:wrap}.rg-home-objective-card__services a{padding:7px 10px;border:1px solid rgba(255,255,255,.11);border-radius:999px;background:rgba(255,255,255,.035);color:rgba(255,255,255,.72);font-size:11px;font-weight:750;text-decoration:none}.rg-home-objective-card__services a:hover{border-color:rgba(117,159,255,.42);color:#fff}.rg-home-objective-card__contact{width:max-content;margin-top:auto;padding-top:24px;color:#fff;font-size:13px;font-weight:850;text-decoration:none}.rg-home-objective-card__contact::after{content:"";width:24px;height:1px;margin-left:9px;display:inline-block;vertical-align:middle;background:#75a2ff;transition:width var(--motion-interaction,180ms) ease}.rg-home-objective-card__contact:hover::after{width:34px}@media(max-width:760px){.rg-home-objectives{padding:58px 0}.rg-home-objectives__head{align-items:flex-start;flex-direction:column}.rg-home-objectives__grid{grid-template-columns:1fr}.rg-home-objective-card{min-height:0;padding:22px;grid-template-columns:44px minmax(0,1fr);gap:15px}.rg-home-objective-card__icon{width:44px;height:44px;border-radius:13px}.rg-home-objective-card__icon svg{width:22px;height:22px}.rg-home-objective-card__contact{margin-top:22px;padding-top:0}}@media(max-width:420px){.rg-home-objectives__head>a{width:100%;text-align:center}.rg-home-objective-card{padding:20px 17px;grid-template-columns:1fr}.rg-home-objective-card__icon{margin-bottom:2px}.rg-home-objective-card h3{font-size:23px}.rg-home-objective-card__services{display:grid;grid-template-columns:1fr}.rg-home-objective-card__services a{text-align:center}}@media(prefers-reduced-motion:reduce){.rg-home-objective-card,.rg-home-objective-card__contact::after{transition:none}.rg-home-objective-card:hover{transform:none}}
`;
