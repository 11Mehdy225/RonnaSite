import { Component } from "react";
import { useLocation } from "react-router-dom";
import logo from "../../assets/brands/logoRG-optimized.png";

const RECOVERY_KEY = "rg-render-recovery";
const HOME_RECOVERY_KEY = "rg-home-recovery";
const RECOVERY_WINDOW = 60_000;

function canAttemptRecovery(key) {
  const previousAttempt = Number(window.sessionStorage.getItem(key) || 0);
  const now = Date.now();
  if (previousAttempt && now - previousAttempt <= RECOVERY_WINDOW) return false;
  window.sessionStorage.setItem(key, String(now));
  return true;
}

class ErrorBoundaryCore extends Component {
  state = { crashed: false };
  recoveryTimer = null;

  recoverWhenOnline = () => window.location.reload();

  static getDerivedStateFromError() { return { crashed: true }; }

  componentDidCatch(error) {
    console.error("Application error:", error);

    if (canAttemptRecovery(RECOVERY_KEY)) {
      window.location.reload();
      return;
    }

    if (window.location.pathname !== "/" && canAttemptRecovery(HOME_RECOVERY_KEY)) {
      window.location.replace("/");
      return;
    }

    window.addEventListener("online", this.recoverWhenOnline, { once: true });
    this.recoveryTimer = window.setTimeout(() => window.location.reload(), RECOVERY_WINDOW);
  }

  componentDidUpdate(previousProps) {
    if (this.state.crashed && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ crashed: false });
    }
  }

  componentWillUnmount() {
    window.removeEventListener("online", this.recoverWhenOnline);
    if (this.recoveryTimer) window.clearTimeout(this.recoveryTimer);
  }

  render() {
    if (!this.state.crashed) return this.props.children;
    return (
      <main className="rg-recovery" aria-live="polite" aria-busy="true">
        <div className="rg-recovery__brand">
          <img src={logo} alt="" width="64" height="64" />
          <div><strong>RONNA GROUP</strong><span>Innovation · Technologie · Impact</span></div>
        </div>
        <div className="rg-recovery__status">
          <span>Connexion en cours</span>
          <h1>Nous préparons la page.</h1>
          <p>La navigation reprendra automatiquement dans quelques instants.</p>
          <i aria-hidden="true"><b /></i>
        </div>
        <style>{recoveryCss}</style>
      </main>
    );
  }
}

export default function ErrorBoundary({ children }) {
  const location = useLocation();
  return <ErrorBoundaryCore resetKey={location.key}>{children}</ErrorBoundaryCore>;
}

const recoveryCss = `
.rg-recovery{min-height:100vh;padding:clamp(28px,6vw,72px);display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;background:#030a1a;color:#fff;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.rg-recovery__brand{display:flex;align-items:center;gap:15px}.rg-recovery__brand img{width:54px;height:54px;object-fit:contain}.rg-recovery__brand strong,.rg-recovery__brand span{display:block}.rg-recovery__brand strong{font-size:15px;letter-spacing:4px}.rg-recovery__brand span{margin-top:5px;color:rgba(255,255,255,.58);font-size:13px}.rg-recovery__status{width:min(620px,100%);margin:auto 0}.rg-recovery__status>span{color:#86a8ff;font-size:11px;font-weight:850;letter-spacing:1.8px;text-transform:uppercase}.rg-recovery__status h1{margin:12px 0;font-size:clamp(38px,7vw,70px);line-height:1;letter-spacing:-2px}.rg-recovery__status p{margin:0;color:rgba(255,255,255,.62);font-size:16px;line-height:1.65}.rg-recovery__status i{width:min(280px,70vw);height:3px;margin-top:28px;display:block;overflow:hidden;border-radius:999px;background:rgba(255,255,255,.1)}.rg-recovery__status b{width:45%;height:100%;display:block;border-radius:inherit;background:#3b63df;animation:rg-recovery-progress 1.1s cubic-bezier(.22,1,.36,1) infinite alternate}@keyframes rg-recovery-progress{to{transform:translateX(122%)}}@media(prefers-reduced-motion:reduce){.rg-recovery__status b{width:100%;animation:none}}
`;
