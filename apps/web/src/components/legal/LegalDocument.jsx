import SEO from "../SEO.jsx";

export default function LegalDocument({ title, description, canonical, intro, children }) {
  return (
    <>
      <SEO title={`${title} | Ronna Group`} description={description} canonical={canonical} type="website" />
      <main className="rg-legal" id="contenu-juridique">
        <header className="rg-legal__header">
          <span className="rg-legal__eyebrow">Informations juridiques</span>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className="rg-legal__meta"><span>Version du 10 décembre 2026</span><span>Validation juridique requise avant publication</span></div>
        </header>
        <div className="rg-legal__notice" role="note">
          Ce document constitue une base d’information. Il doit être relu par un professionnel du droit en Côte d’Ivoire et de la protection des données avant sa publication définitive.
        </div>
        <div className="rg-legal__content">{children}</div>
      </main>
      <style>{css}</style>
    </>
  );
}

const css = `
.rg-legal{max-width:980px;margin:0 auto;padding:150px 24px 90px;color:#fff}.rg-legal *{box-sizing:border-box}.rg-legal__header{max-width:850px}.rg-legal__eyebrow{color:#82a7ff;font-size:12px;font-weight:900;letter-spacing:1.5px;text-transform:uppercase}.rg-legal h1{margin:14px 0 18px;font-size:clamp(38px,6vw,66px);line-height:1.02;letter-spacing:-2px}.rg-legal__header>p{margin:0;color:rgba(255,255,255,.7);font-size:18px;line-height:1.75}.rg-legal__meta{margin-top:24px;display:flex;gap:9px;flex-wrap:wrap}.rg-legal__meta span{padding:8px 11px;border:1px solid rgba(130,167,255,.23);border-radius:999px;background:rgba(31,79,216,.1);color:#b8ceff;font-size:12px;font-weight:750}.rg-legal__notice{margin:30px 0;padding:18px 20px;border:1px solid rgba(255,181,92,.28);border-radius:14px;background:rgba(255,138,31,.07);color:#ffd0a1;font-size:14px;line-height:1.65}.rg-legal__content{display:grid;gap:15px}.rg-legal__content section{padding:27px 28px;border:1px solid rgba(255,255,255,.1);border-radius:17px;background:rgba(255,255,255,.03)}.rg-legal__content h2{margin:0 0 12px;font-size:22px}.rg-legal__content p,.rg-legal__content li{color:rgba(255,255,255,.7);font-size:15px;line-height:1.75}.rg-legal__content p{margin:0}.rg-legal__content p+p{margin-top:10px}.rg-legal__content ul{margin:10px 0 0;padding-left:20px}.rg-legal__content a{color:#9ab9ff;font-weight:750}.rg-legal__content strong{color:#fff}.rg-legal__content address{font-style:normal}.rg-legal a:focus-visible{outline:3px solid #9ab9ff;outline-offset:4px}@media(max-width:680px){.rg-legal{padding:120px 16px 65px}.rg-legal__content section{padding:22px 19px}.rg-legal h1{letter-spacing:-1.2px}}
`;
