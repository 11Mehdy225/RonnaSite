import { Link } from "react-router-dom";
import SEO from "../SEO.jsx";

export default function GboroLegalDocument({
  title,
  description,
  canonical,
  intro,
  activeDocument,
  sections,
  effectiveDate = "14 décembre 2026",
}) {
  return (
    <>
      <SEO title={`${title} | GBORO`} description={description} canonical={canonical} type="website" />
      <main className="rg-gboro-legal" id="contenu-juridique">
        <header className="rg-gboro-legal__hero">
          <div className="rg-gboro-legal__product" aria-label="GBORO, une réalisation Ronna Group">
            <span>
              <strong>GBORO</strong>
              <small>Une réalisation Ronna Group</small>
            </span>
          </div>
          <p className="rg-gboro-legal__eyebrow">Informations juridiques · Version 1.0.0</p>
          <h1>{title}</h1>
          <p className="rg-gboro-legal__intro">{intro}</p>
          <div className="rg-gboro-legal__meta" aria-label="Statut du document">
            <span>Application GBORO</span>
            <span>Entrée en vigueur : {effectiveDate}</span>
          </div>
        </header>

        <nav className="rg-gboro-legal__switcher" aria-label="Documents juridiques GBORO">
          <Link className={activeDocument === "privacy" ? "is-active" : ""} to="/gboro/privacy" aria-current={activeDocument === "privacy" ? "page" : undefined}>
            Politique de confidentialité
          </Link>
          <Link className={activeDocument === "terms" ? "is-active" : ""} to="/gboro/terms" aria-current={activeDocument === "terms" ? "page" : undefined}>
            Conditions d’utilisation
          </Link>
        </nav>

        <div className="rg-gboro-legal__validation" role="note">
          <strong>Document publié.</strong> Entrée en vigueur le {effectiveDate}.
        </div>

        <div className="rg-gboro-legal__layout">
          <aside className="rg-gboro-legal__toc" aria-label="Sommaire">
            <span>Sommaire</span>
            <ol>
              {sections.map((section) => (
                <li key={section.id}><a href={`#${section.id}`}>{section.shortTitle || section.title}</a></li>
              ))}
            </ol>
          </aside>

          <article className="rg-gboro-legal__document">
            {sections.map((section, index) => (
              <section id={section.id} key={section.id}>
                <p className="rg-gboro-legal__section-number">{String(index + 1).padStart(2, "0")}</p>
                <h2>{index + 1}. {section.title}</h2>
                <div className="rg-gboro-legal__section-body">{section.content}</div>
              </section>
            ))}
          </article>
        </div>

        <footer className="rg-gboro-legal__footer">
          <div>
            <strong>Ronna Group SARL</strong>
            <span>Abidjan, Côte d’Ivoire</span>
            <a href="mailto:contact@ronnagroup.net">contact@ronnagroup.net</a>
          </div>
          <Link to="/realisations/gboro">Découvrir la réalisation GBORO</Link>
        </footer>
      </main>
      <style>{css}</style>
    </>
  );
}

const css = `
.rg-gboro-legal{--legal-green:#61e394;--legal-green-soft:#aaf4c5;--legal-surface:rgba(10,31,31,.82);position:relative;width:min(1180px,calc(100% - 40px));margin:0 auto;padding:132px 0 76px;color:#fff}.rg-gboro-legal *{box-sizing:border-box}.rg-gboro-legal__hero{max-width:930px;padding:42px;border:1px solid rgba(97,227,148,.2);border-radius:28px;background:linear-gradient(135deg,rgba(12,48,39,.94),rgba(5,19,35,.94));box-shadow:0 24px 80px rgba(0,0,0,.2)}.rg-gboro-legal__product{margin-bottom:38px;padding-left:14px;border-left:3px solid var(--legal-green)}.rg-gboro-legal__product>span{display:grid;gap:3px}.rg-gboro-legal__product strong{font-size:15px;letter-spacing:2.3px}.rg-gboro-legal__product small{color:rgba(255,255,255,.62);font-size:13px}.rg-gboro-legal__eyebrow,.rg-gboro-legal__section-number{margin:0;color:var(--legal-green);font-size:12px;font-weight:900;letter-spacing:1.8px;text-transform:uppercase}.rg-gboro-legal h1{max-width:840px;margin:14px 0 18px;font-size:clamp(42px,7vw,78px);line-height:1;letter-spacing:-3px}.rg-gboro-legal__intro{max-width:760px;margin:0;color:rgba(255,255,255,.72);font-size:18px;line-height:1.75}.rg-gboro-legal__meta{display:flex;gap:10px;flex-wrap:wrap;margin-top:28px}.rg-gboro-legal__meta span{padding:8px 12px;border:1px solid rgba(97,227,148,.22);border-radius:999px;background:rgba(97,227,148,.07);color:var(--legal-green-soft);font-size:13px;font-weight:750}.rg-gboro-legal__switcher{display:flex;gap:10px;flex-wrap:wrap;margin:28px 0}.rg-gboro-legal__switcher a{min-height:46px;padding:0 18px;display:inline-flex;align-items:center;border:1px solid rgba(255,255,255,.12);border-radius:999px;background:rgba(255,255,255,.035);color:rgba(255,255,255,.72);font-size:14px;font-weight:800}.rg-gboro-legal__switcher a.is-active{border-color:rgba(97,227,148,.38);background:rgba(97,227,148,.12);color:#fff}.rg-gboro-legal__validation{margin-bottom:30px;padding:18px 20px;border:1px solid rgba(255,196,112,.25);border-radius:16px;background:rgba(255,170,57,.07);color:#f8d6a7;font-size:14px;line-height:1.65}.rg-gboro-legal__validation strong{color:#ffe8c7}.rg-gboro-legal__layout{display:grid;grid-template-columns:270px minmax(0,1fr);gap:26px;align-items:start}.rg-gboro-legal__toc{position:sticky;top:94px;padding:22px;border:1px solid rgba(255,255,255,.1);border-radius:20px;background:rgba(4,18,32,.88);backdrop-filter:blur(16px)}.rg-gboro-legal__toc>span{display:block;margin-bottom:13px;color:#fff;font-size:14px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase}.rg-gboro-legal__toc ol{margin:0;padding-left:20px;display:grid;gap:9px}.rg-gboro-legal__toc li{color:rgba(97,227,148,.7);font-size:13px}.rg-gboro-legal__toc a{color:rgba(255,255,255,.7);line-height:1.45}.rg-gboro-legal__toc a:hover{color:#fff}.rg-gboro-legal__document{display:grid;gap:16px;min-width:0}.rg-gboro-legal__document section{scroll-margin-top:100px;padding:30px 32px;border:1px solid rgba(255,255,255,.1);border-radius:20px;background:linear-gradient(145deg,rgba(255,255,255,.045),rgba(255,255,255,.02))}.rg-gboro-legal__section-number{margin-bottom:9px}.rg-gboro-legal__document h2{margin:0 0 14px;font-size:clamp(22px,3vw,28px);line-height:1.2}.rg-gboro-legal__section-body{color:rgba(255,255,255,.72);font-size:16px;line-height:1.75}.rg-gboro-legal__section-body p{margin:0}.rg-gboro-legal__section-body p+p{margin-top:12px}.rg-gboro-legal__section-body ul{margin:10px 0 0;padding-left:22px}.rg-gboro-legal__section-body li+li{margin-top:7px}.rg-gboro-legal__section-body strong{color:#fff}.rg-gboro-legal__section-body a{color:var(--legal-green-soft);font-weight:800;text-decoration:underline;text-underline-offset:3px}.rg-gboro-legal__section-body address{font-style:normal}.rg-gboro-legal__footer{margin-top:30px;padding:28px 30px;display:flex;align-items:center;justify-content:space-between;gap:24px;border:1px solid rgba(97,227,148,.18);border-radius:20px;background:var(--legal-surface)}.rg-gboro-legal__footer>div{display:grid;gap:5px}.rg-gboro-legal__footer span{color:rgba(255,255,255,.64);font-size:14px}.rg-gboro-legal__footer a{color:var(--legal-green-soft);font-weight:800}.rg-gboro-legal :focus-visible{outline:3px solid var(--legal-green);outline-offset:4px}
@media(max-width:900px){.rg-gboro-legal{width:min(100% - 32px,760px);padding-top:116px}.rg-gboro-legal__hero{padding:34px}.rg-gboro-legal__layout{grid-template-columns:1fr}.rg-gboro-legal__toc{position:static}.rg-gboro-legal__toc ol{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 24px}}
@media(max-width:600px){.rg-gboro-legal{width:calc(100% - 24px);padding:106px 0 54px}.rg-gboro-legal__hero{padding:26px 20px;border-radius:22px}.rg-gboro-legal__product{margin-bottom:28px}.rg-gboro-legal h1{letter-spacing:-1.8px}.rg-gboro-legal__intro{font-size:16px}.rg-gboro-legal__switcher{display:grid;grid-template-columns:1fr}.rg-gboro-legal__switcher a{justify-content:center;text-align:center}.rg-gboro-legal__toc ol{grid-template-columns:1fr}.rg-gboro-legal__document section{padding:24px 20px}.rg-gboro-legal__footer{align-items:flex-start;flex-direction:column;padding:24px 20px}}
@media(prefers-reduced-motion:reduce){.rg-gboro-legal *{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
