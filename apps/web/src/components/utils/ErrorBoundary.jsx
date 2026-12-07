import { Component } from "react";
import { useLocation } from "react-router-dom";

const RECOVERY_KEY = "rg-render-recovery";

function isRecoverableLoadError(error) {
  const message = String(error?.message || error || "").toLowerCase();
  return [
    "failed to fetch dynamically imported module",
    "importing a module script failed",
    "error loading dynamically imported module",
    "load failed",
    "chunkloaderror",
  ].some((part) => message.includes(part));
}

class ErrorBoundaryCore extends Component {
  state = { crashed: false };

  static getDerivedStateFromError() { return { crashed: true }; }

  componentDidCatch(error) {
    console.error("Application error:", error);

    if (isRecoverableLoadError(error)) {
      const previousAttempt = Number(window.sessionStorage.getItem(RECOVERY_KEY) || 0);
      const now = Date.now();
      if (!previousAttempt || now - previousAttempt > 60_000) {
        window.sessionStorage.setItem(RECOVERY_KEY, String(now));
        window.location.reload();
      }
    }
  }

  componentDidUpdate(previousProps) {
    if (this.state.crashed && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ crashed: false });
    }
  }

  render() {
    if (!this.state.crashed) return this.props.children;
    const retry = () => {
      window.sessionStorage.removeItem(RECOVERY_KEY);
      window.sessionStorage.removeItem("rg-preload-recovery");
      window.location.reload();
    };
    return (
      <main style={styles.page}>
        <div style={styles.card}>
          <h1>Un problème est survenu</h1>
          <p>La page n’a pas pu s’afficher correctement. Vérifiez votre connexion puis réessayez.</p>
          <div style={styles.actions}>
            <button type="button" onClick={retry} style={styles.button}>Réessayer</button>
            <button type="button" onClick={() => window.location.assign("/")} style={styles.secondary}>Retour à l’accueil</button>
          </div>
        </div>
      </main>
    );
  }
}

export default function ErrorBoundary({ children }) {
  const location = useLocation();
  return <ErrorBoundaryCore resetKey={location.key}>{children}</ErrorBoundaryCore>;
}

const baseButton = { padding: "12px 16px", borderRadius: 999, color: "white", fontWeight: 800, cursor: "pointer" };
const styles = {
  page: { minHeight: "100vh", display: "grid", placeItems: "center", padding: 18, background: "#030A1A" },
  card: { width: "min(560px,100%)", padding: 24, borderRadius: 22, border: "1px solid rgba(255,255,255,.12)", color: "white" },
  actions: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 },
  button: { ...baseButton, border: 0, background: "#1F4FD8" },
  secondary: { ...baseButton, border: "1px solid rgba(255,255,255,.14)", background: "rgba(255,255,255,.04)" },
};
