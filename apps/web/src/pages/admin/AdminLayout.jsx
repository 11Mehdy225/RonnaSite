import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { adminLogout } from "../../lib/adminApi.js";
import { preloadRoute } from "../../app/routes.jsx";



const NAV = [
  { to: "/admin", label: "Dashboard", group: "Général" },
  { to: "/admin/quotes", label: "Demandes de devis", group: "Demandes" },
  { to: "/admin/news", label: "Actualités", group: "Contenu" },
  { to: "/admin/projects", label: "Réalisations", group: "Contenu" },
  { to: "/admin/foundation", label: "Fondation", group: "Contenu" },
  { to: "/admin/media", label: "Médiathèque", group: "Contenu" },
  { to: "/admin/activity", label: "Historique", group: "Général" },
  { to: "/admin/analytics", label: "Campagnes", group: "Général" },
  { to: "/admin/settings", label: "Sécurité", group: "Général" },
];

export default function AdminLayout() {
  const nav = useNavigate();
  const location = useLocation();
  const [me, setMe] = useState(null); // {sub,email,role}
  const [loadingMe, setLoadingMe] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  const goSite = () => nav("/", { replace: true });

  const fetchMe = async () => {
    setLoadingMe(true);
    try {
      const res = await fetch("/api/admin/auth/me", { credentials: "include" });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || json?.ok !== true) {
        // cookie absent/expiré
        nav("/admin/login", { replace: true });
        return;
      }
      setMe(json.user || null);
    } catch {
      // si l’API ne répond pas : on renvoie login (ou tu peux afficher un message)
      nav("/admin/login", { replace: true });
    } finally {
      setLoadingMe(false);
    }
  };

  useEffect(() => {
    fetchMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // const logout = async () => {
  //   try {
  //     await fetch("/api/admin/auth/logout", {
  //       method: "POST",
  //       credentials: "include",
  //     });
  //   } catch {
  //     // ignore
  //   } finally {
  //     nav("/admin/login", { replace: true });
  //   }
  // };
  
  
  const logout = async () => {
  if (loggingOut) return;
  setLoggingOut(true);
  try { await adminLogout(); } catch (err){console.log(err)}
  nav("/admin/login", { replace: true });
};

  return (
    <div className="rgAdminShell" style={styles.shell}>
      <aside className="rgAdminSidebar" style={styles.sidebar}>
        <div style={styles.brand}>
          <div style={styles.brandTop}>RONNA</div>
          <div style={styles.brandSub}>Dashboard Admin</div>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionTitle}>Général</div>
          <nav className="rgAdminNav" style={styles.nav}>
            {NAV.filter((x) => x.group === "Général").map((item) => (
              <NavItem key={item.to} {...item} />
            ))}
          </nav>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionTitle}>Demandes</div>
          <nav className="rgAdminNav" style={styles.nav}>
            {NAV.filter((x) => x.group === "Demandes").map((item) => (
              <NavItem key={item.to} {...item} />
            ))}
          </nav>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionTitle}>Contenu</div>
          <nav className="rgAdminNav" style={styles.nav}>
            {NAV.filter((x) => x.group === "Contenu").map((item) => (
              <NavItem key={item.to} {...item} />
            ))}
          </nav>
        </div>

        <div style={styles.sideFooter}>
          <button type="button" style={styles.btnGhost} onClick={goSite}>
            Voir le site
          </button>

          <button type="button" style={styles.btnDanger} onClick={logout} disabled={loggingOut} aria-busy={loggingOut}>
            {loggingOut ? "Déconnexion…" : "Déconnexion"}
          </button>

          <div style={styles.small}>
            {loadingMe ? (
              <span>Session…</span>
            ) : (
              <>
                Connecté : <strong>{me?.email || "—"}</strong>{" "}
                <span style={{ opacity: 0.7 }}>({me?.role || "ADMIN"})</span>
              </>
            )}
          </div>
        </div>
      </aside>

      <div className="rgAdminRight" style={styles.right}>
        <main className="rgAdminMain" style={styles.main}>
          <div className="rg-route-frame" key={location.pathname}>
            <Outlet />
          </div>
        </main>
      </div>

      <style>{`
        .rgAdminLink:hover {
          transform: translateY(-1px);
          border-color: rgba(255,255,255,0.16);
          background: rgba(255,255,255,0.04);
        }
        .rgAdminLink:active { transform: translateY(0px); }

        @media (max-width: 980px) {
          .rgAdminShell {
            width: 100% !important;
            max-width: 100vw !important;
            grid-template-columns: minmax(0, 1fr) !important;
            overflow-x: hidden !important;
          }
          .rgAdminSidebar {
            width: 100% !important;
            max-width: 100vw !important;
            box-sizing: border-box !important;
            position: relative !important;
            top: 0;
            z-index: 40;
            height: auto !important;
            overflow: hidden !important;
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.10) !important;
          }
          .rgAdminNav {
            display: flex !important;
            gap: 8px !important;
            overflow-x: auto !important;
            padding-bottom: 8px !important;
          }
          .rgAdminLink { white-space: nowrap; }
          .rgAdminRight, .rgAdminMain {
            width: 100% !important;
            min-width: 0 !important;
            max-width: 100vw !important;
            box-sizing: border-box !important;
          }
          .rgAdminSidebar > div:last-child {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) !important;
          }
          .rgAdminSidebar > div:last-child > div:last-child {
            grid-column: 1 / -1;
            overflow-wrap: anywhere;
          }
        }
        @media (max-width: 600px) {
          .rgAdminSidebar { padding: 10px !important; }
          .rgAdminSidebar > div:not(:first-child):not(:last-child) > div:first-child { display: none; }
          .rgAdminNav { padding-bottom: 4px !important; }
          .rgAdminLink { padding: 9px 11px !important; font-size: 13px; }
          .rgAdminMain { padding: 14px 12px 48px !important; }
        }
      `}</style>
    </div>
  );
}

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className="rgAdminLink"
      onPointerEnter={() => preloadRoute(to)}
      onFocus={() => preloadRoute(to)}
      style={({ isActive }) => ({
        ...styles.link,
        ...(isActive ? styles.linkActive : null),
      })}
    >
      {label}
    </NavLink>
  );
}

const styles = {
  right: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },

  shell: {
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    minHeight: "100vh",
  },
  sidebar: {
    borderRight: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(3,10,26,0.55)",
    backdropFilter: "blur(12px)",
    padding: 14,
    position: "sticky",
    top: 0,
    height: "100vh",
  },
  brand: {
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.03)",
    padding: 12,
    marginBottom: 12,
  },
  brandTop: {
    fontWeight: 950,
    letterSpacing: 2,
    color: "rgba(255,255,255,0.92)",
  },
  brandSub: { marginTop: 4, color: "rgba(255,255,255,0.65)", fontSize: 12 },

  section: { marginTop: 10 },
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.55)",
    padding: "6px 6px",
  },

  nav: { display: "grid", gap: 8 },

  link: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    padding: "12px 12px",
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.02)",
    color: "rgba(255,255,255,0.86)",
    textDecoration: "none",
    transition: "transform .12s ease, background .12s ease, border-color .12s ease",
  },
  linkActive: {
    background: "rgba(31,79,216,0.16)",
    borderColor: "rgba(31,79,216,0.35)",
  },

  sideFooter: {
    marginTop: 14,
    paddingTop: 12,
    borderTop: "1px solid rgba(255,255,255,0.10)",
    display: "grid",
    gap: 10,
  },

  btnGhost: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: 16,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "rgba(255,255,255,0.88)",
    cursor: "pointer",
  },
  btnDanger: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: 16,
    background: "rgba(239,68,68,0.12)",
    border: "1px solid rgba(239,68,68,0.28)",
    color: "rgba(255,255,255,0.92)",
    cursor: "pointer",
  },

  small: { fontSize: 12, color: "rgba(255,255,255,0.60)", textAlign: "center" },

  main: { padding: "18px 18px 60px" },
};
