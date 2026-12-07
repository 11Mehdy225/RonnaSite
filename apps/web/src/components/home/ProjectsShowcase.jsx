import { Link } from "react-router-dom";

const BuildIcon = ({ type }) => {
  if (type === "frame") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
        <path d="M3.5 9h17M8.5 9v11" />
      </svg>
    );
  }

  if (type === "code") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4l-3 16" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5h16v11H4zM8 20h8M12 16.5V20" />
      <path d="m8.5 11.5 2.2 2.2 4.8-5" />
    </svg>
  );
};

export default function ProjectsShowcase() {
  return (
    <section id="projets" className="rg-build-showcase">
      <div className="rg-build-showcase__container">
        <div className="rg-build-showcase__copy">
          <span className="rg-build-showcase__kicker">De l’idée au produit</span>
          <h2>Nous construisons des expériences numériques utiles.</h2>
          <p>
            Chaque projet prend forme par étapes : une structure claire, une interface
            cohérente, un développement maîtrisé et une mise en ligne soignée.
          </p>
          <div className="rg-build-showcase__tags" aria-label="Étapes de réalisation">
            <span>Cadrage</span>
            <span>Design</span>
            <span>Développement</span>
            <span>Livraison</span>
          </div>
          <Link className="rg-build-showcase__cta" to="/realisations">
            Découvrir nos réalisations
          </Link>
        </div>

        <div
          className="rg-build-lab"
          role="img"
          aria-label="Illustration animée des étapes de conception et de développement d’un produit numérique"
        >
          <div className="rg-build-lab__bar" aria-hidden="true">
            <div className="rg-build-lab__window-controls"><i /><i /><i /></div>
            <span>ronna / atelier-numérique</span>
            <b>En construction</b>
          </div>

          <div className="rg-build-lab__canvas" aria-hidden="true">
            <div className="rg-build-lab__grid" />
            <div className="rg-build-lab__flow">
              <article className="rg-build-step rg-build-step--frame">
                <div className="rg-build-step__head">
                  <span><BuildIcon type="frame" /></span>
                  <strong>Structure</strong>
                </div>
                <div className="rg-build-step__wireframe">
                  <i /><i /><i /><i />
                </div>
              </article>

              <div className="rg-build-connector"><i /></div>

              <article className="rg-build-step rg-build-step--code">
                <div className="rg-build-step__head">
                  <span><BuildIcon type="code" /></span>
                  <strong>Développement</strong>
                </div>
                <div className="rg-build-step__code">
                  <i><b>const</b> produit = build(&#123;</i>
                  <i>&nbsp;&nbsp;design: <em>"clair"</em>,</i>
                  <i>&nbsp;&nbsp;impact: <em>true</em></i>
                  <i>&#125;);</i>
                </div>
              </article>

              <div className="rg-build-connector rg-build-connector--late"><i /></div>

              <article className="rg-build-step rg-build-step--ready">
                <div className="rg-build-step__head">
                  <span><BuildIcon type="ready" /></span>
                  <strong>Produit prêt</strong>
                </div>
                <div className="rg-build-step__product">
                  <i className="rg-build-step__product-nav" />
                  <div><i /><i /></div>
                  <b><i /><i /><i /></b>
                </div>
                <div className="rg-build-step__status"><i /> Testé et livré</div>
              </article>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .rg-build-showcase{padding:78px 0;border-block:1px solid rgba(255,255,255,.08);background:radial-gradient(circle at 78% 40%,rgba(31,79,216,.13),transparent 33%),rgba(3,10,26,.3);overflow:hidden}
        .rg-build-showcase *{box-sizing:border-box;min-width:0}
        .rg-build-showcase__container{width:min(1200px,calc(100% - 36px));margin:0 auto;display:grid;grid-template-columns:minmax(0,.82fr) minmax(520px,1.18fr);gap:64px;align-items:center}
        .rg-build-showcase__copy{max-width:500px}
        .rg-build-showcase__kicker{display:block;color:#79b9ff;font-size:11px;font-weight:900;letter-spacing:1.7px;text-transform:uppercase}
        .rg-build-showcase h2{margin:12px 0 0;font-size:clamp(34px,4vw,52px);line-height:1.04;letter-spacing:-1.8px}
        .rg-build-showcase__copy>p{margin:20px 0 0;color:rgba(255,255,255,.64);font-size:16px;line-height:1.75}
        .rg-build-showcase__tags{margin-top:24px;display:flex;gap:8px;flex-wrap:wrap}
        .rg-build-showcase__tags span{padding:7px 10px;border:1px solid rgba(126,168,255,.17);border-radius:999px;background:rgba(70,112,219,.07);color:rgba(218,229,255,.73);font-size:11px;font-weight:750}
        .rg-build-showcase__cta{width:max-content;margin-top:30px;padding:14px 19px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(130,166,255,.42);border-radius:999px;background:#1f4fd8;color:#fff;font-size:13px;font-weight:850;text-decoration:none;box-shadow:0 12px 34px rgba(31,79,216,.22);transition:transform 180ms cubic-bezier(.22,1,.36,1),background 180ms ease,box-shadow 180ms ease}
        .rg-build-showcase__cta:hover{transform:translateY(-2px);background:#2b5bdf;box-shadow:0 16px 38px rgba(31,79,216,.29)}
        .rg-build-showcase__cta:active{transform:scale(.98)}
        .rg-build-showcase__cta:focus-visible{outline:3px solid rgba(125,174,255,.72);outline-offset:4px}
        .rg-build-lab{position:relative;border:1px solid rgba(139,169,241,.2);border-radius:25px;background:linear-gradient(145deg,rgba(11,24,54,.96),rgba(5,13,31,.96));box-shadow:0 30px 80px rgba(0,0,0,.3);overflow:hidden}
        .rg-build-lab::before{content:"";position:absolute;inset:auto -16% -40% 15%;height:75%;background:radial-gradient(circle,rgba(47,92,219,.2),transparent 68%);pointer-events:none}
        .rg-build-lab__bar{height:54px;padding:0 17px;display:grid;grid-template-columns:90px minmax(0,1fr) auto;align-items:center;gap:10px;border-bottom:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.47);font-size:10px;font-weight:700;letter-spacing:.4px}
        .rg-build-lab__bar>b{padding:6px 9px;border:1px solid rgba(106,157,255,.18);border-radius:999px;background:rgba(51,101,224,.09);color:#86adff;font-size:8px;letter-spacing:.8px;text-transform:uppercase}
        .rg-build-lab__window-controls{display:flex;gap:6px}
        .rg-build-lab__window-controls i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.18)}
        .rg-build-lab__window-controls i:nth-child(2){background:rgba(91,143,255,.38)}
        .rg-build-lab__canvas{position:relative;min-height:410px;padding:50px 27px 38px;display:flex;align-items:center}
        .rg-build-lab__grid{position:absolute;inset:0;opacity:.2;background-image:linear-gradient(rgba(109,147,238,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(109,147,238,.13) 1px,transparent 1px);background-size:28px 28px;mask-image:linear-gradient(to bottom,black,transparent 95%)}
        .rg-build-lab__flow{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) 34px minmax(0,1fr) 34px minmax(0,1fr);align-items:center}
        .rg-build-step{height:252px;padding:16px;display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.1);border-radius:17px;background:linear-gradient(155deg,rgba(255,255,255,.065),rgba(255,255,255,.018));box-shadow:0 18px 38px rgba(0,0,0,.16);animation:rg-build-stage 6s cubic-bezier(.22,1,.36,1) infinite}
        .rg-build-step--code{animation-delay:.75s}
        .rg-build-step--ready{animation-delay:1.5s}
        .rg-build-step__head{display:flex;align-items:center;gap:9px;color:rgba(255,255,255,.82);font-size:10px}
        .rg-build-step__head>span{width:29px;height:29px;display:grid;place-items:center;border:1px solid rgba(103,151,255,.24);border-radius:9px;background:rgba(31,79,216,.11);color:#7ba9ff}
        .rg-build-step__head svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
        .rg-build-step__wireframe{margin-top:20px;display:grid;grid-template-columns:.78fr 1.22fr;grid-template-rows:38px 52px 52px;gap:7px}
        .rg-build-step__wireframe i{display:block;border:1px solid rgba(103,151,255,.2);border-radius:7px;background:rgba(66,111,226,.07)}
        .rg-build-step__wireframe i:first-child{grid-column:1/-1;background:linear-gradient(90deg,rgba(83,129,240,.22) 35%,rgba(83,129,240,.06) 35%)}
        .rg-build-step__wireframe i:nth-child(2){grid-row:2/4}
        .rg-build-step__code{margin-top:20px;padding:14px 11px;display:grid;gap:9px;border:1px solid rgba(255,255,255,.07);border-radius:10px;background:rgba(0,4,15,.42);font:7.5px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;color:rgba(220,230,255,.62)}
        .rg-build-step__code i{font-style:normal;white-space:nowrap;overflow:hidden;animation:rg-build-code 6s ease infinite}
        .rg-build-step__code i:nth-child(2){animation-delay:.12s}.rg-build-step__code i:nth-child(3){animation-delay:.24s}.rg-build-step__code i:nth-child(4){animation-delay:.36s}
        .rg-build-step__code b{color:#7daaff}.rg-build-step__code em{color:#68d9bd;font-style:normal}
        .rg-build-step__product{margin-top:20px;padding:9px;flex:1;border:1px solid rgba(116,158,255,.17);border-radius:10px;background:rgba(3,10,26,.55)}
        .rg-build-step__product-nav{height:14px;display:block;border-radius:4px;background:linear-gradient(90deg,#315ed0 28%,rgba(255,255,255,.055) 28%)}
        .rg-build-step__product>div{margin-top:8px;display:grid;grid-template-columns:1.25fr .75fr;gap:6px}
        .rg-build-step__product>div i{height:47px;border-radius:5px;background:rgba(255,255,255,.055)}
        .rg-build-step__product>div i:first-child{background:linear-gradient(145deg,rgba(55,103,220,.32),rgba(255,255,255,.05))}
        .rg-build-step__product>b{margin-top:6px;display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
        .rg-build-step__product>b i{height:25px;border-radius:4px;background:rgba(255,255,255,.045)}
        .rg-build-step__status{margin-top:11px;display:flex;align-items:center;gap:6px;color:#79dbbd;font-size:8px;font-weight:800}
        .rg-build-step__status>i{width:6px;height:6px;border-radius:50%;background:#55d6ad;box-shadow:0 0 0 4px rgba(85,214,173,.09);animation:rg-build-status 2s ease-in-out infinite}
        .rg-build-connector{height:1px;position:relative;background:rgba(91,137,244,.2)}
        .rg-build-connector i{position:absolute;top:-3px;left:0;width:7px;height:7px;border-radius:50%;background:#6c9dff;box-shadow:0 0 14px #5a8eff;animation:rg-build-travel 3s cubic-bezier(.22,1,.36,1) infinite}
        .rg-build-connector--late i{animation-delay:1.5s}
        @keyframes rg-build-stage{0%,12%,100%{transform:translateY(0);border-color:rgba(255,255,255,.1)}20%,36%{transform:translateY(-5px);border-color:rgba(103,151,255,.38)}48%{transform:translateY(0);border-color:rgba(255,255,255,.1)}}
        @keyframes rg-build-travel{0%{opacity:0;transform:translateX(0)}18%{opacity:1}72%{opacity:1}100%{opacity:0;transform:translateX(27px)}}
        @keyframes rg-build-code{0%,15%{clip-path:inset(0 100% 0 0)}28%,80%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 0 0 0)}}
        @keyframes rg-build-status{50%{box-shadow:0 0 0 7px rgba(85,214,173,0)}}
        @media(max-width:980px){.rg-build-showcase__container{grid-template-columns:1fr;gap:38px}.rg-build-showcase__copy{max-width:720px}.rg-build-lab{width:100%}}
        @media(max-width:620px){.rg-build-showcase{padding:58px 0}.rg-build-showcase__container{width:min(100% - 30px,1200px)}.rg-build-showcase h2{font-size:clamp(31px,10vw,42px)}.rg-build-showcase__copy>p{font-size:15px}.rg-build-showcase__cta{width:100%}.rg-build-lab__bar{grid-template-columns:60px minmax(0,1fr)}.rg-build-lab__bar>b{display:none}.rg-build-lab__canvas{min-height:500px;padding:28px 17px}.rg-build-lab__flow{grid-template-columns:1fr;gap:12px}.rg-build-step{height:auto;min-height:132px;padding:14px}.rg-build-step__wireframe{margin-top:13px;grid-template-rows:22px 30px 30px}.rg-build-step__code{margin-top:13px;padding:10px;font-size:8px;gap:6px}.rg-build-step__product{margin-top:12px;min-height:74px}.rg-build-step__product>div i{height:30px}.rg-build-step__product>b i{height:16px}.rg-build-connector{width:1px;height:12px;margin:auto;background:rgba(91,137,244,.2)}.rg-build-connector i{top:0;left:-3px;animation-name:rg-build-travel-mobile}.rg-build-connector--late i{animation-delay:1.5s}}
        @keyframes rg-build-travel-mobile{0%{opacity:0;transform:translateY(0)}18%{opacity:1}72%{opacity:1}100%{opacity:0;transform:translateY(9px)}}
        @media(prefers-reduced-motion:reduce){.rg-build-showcase__cta,.rg-build-step,.rg-build-step__code i,.rg-build-step__status>i,.rg-build-connector i{animation:none!important;transition:none!important;transform:none!important;clip-path:none!important}.rg-build-showcase__cta:hover{transform:none}}
      `}</style>
    </section>
  );
}
