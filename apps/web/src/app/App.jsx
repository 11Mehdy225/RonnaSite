import { Suspense, lazy, useEffect } from "react";
import { Routes, Route ,useLocation} from "react-router-dom";
import { routes } from "./routes.jsx";
import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import ScrollToTop from "../components/utils/ScrollToTop.jsx";
import { Helmet } from "react-helmet-async";
import DataVortexBackground from "../components/background/DataVortexBackground.jsx";
import AnalyticsTracker from "../components/utils/AnalyticsTracker.jsx";
import { PageSkeleton } from "../components/ui/Skeleton.jsx";
import { preloadLikelyRoutes } from "./routes.jsx";

const MentionsLegales = lazy(() => import("../pages/MentionsLegales.jsx"));
const ConditionsUtilisation = lazy(() => import("../pages/ConditionsUtilisation.jsx"));
const PolitiqueConfidentialite = lazy(() => import("../pages/PolitiqueConfidentialite.jsx"));
const GboroPrivacy = lazy(() => import("../pages/GboroPrivacy.jsx"));
const GboroTerms = lazy(() => import("../pages/GboroTerms.jsx"));
const NotFound = lazy(() => import("../pages/NotFound.jsx"));


// function renderRoutes(list) {
//   return list.map((r) => (
//     <Route key={r.path} path={r.path} element={r.element}>
//       {r.children ? renderRoutes(r.children) : null}
//     </Route>
//   ));
// }

function renderRoutes(list, parentKey = "") {
  return list.map((r, idx) => {
    const key = `${parentKey}${r.index ? "index" : (r.path || "no-path")}-${idx}`;

    return (
      <Route
        key={key}
        path={r.index ? undefined : r.path}
        index={Boolean(r.index)}
        element={r.element}
      >
        {r.children ? renderRoutes(r.children, `${key}/`) : null}
      </Route>
    );
  });
}

export default function App() {
  const location = useLocation();
  const { pathname } = location;
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const cancel = preloadLikelyRoutes(pathname);
    return cancel;
  }, [pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.sessionStorage.removeItem("rg-preload-recovery");
      window.sessionStorage.removeItem("rg-render-recovery");
      window.sessionStorage.removeItem("rg-home-recovery");
    }, 15_000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={isAdmin ? "rgAdminApp" : "rgPublicShell"}>
    <Helmet>
        <title>Ronna Group</title>
        <meta
          name="description"
          content="Ronna Group – Groupe d’investissement et actions solidaires en Côte d’Ivoire."
        />
      </Helmet>
    {!isAdmin && <DataVortexBackground />}
    <div id={!isAdmin ? "contenu-principal" : undefined} className={isAdmin ? undefined : "rgPublicContent"}>
    {!isAdmin && <a className="rg-skip-link" href="#contenu-principal">Aller au contenu</a>}
    {!isAdmin && <Navbar />}
      {/* <Navbar /> */}
      <ScrollToTop />
      <AnalyticsTracker />
      <Suspense fallback={<PageSkeleton admin={isAdmin} />}>
        <div className="rg-route-frame" key={isAdmin ? "admin-shell" : location.pathname}>
          <Routes>
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/conditions-utilisation" element={<ConditionsUtilisation />} />
            <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
            <Route path="/gboro/privacy" element={<GboroPrivacy />} />
            <Route path="/gboro/terms" element={<GboroTerms />} />
            {renderRoutes(routes)}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Suspense>
      {!isAdmin && <Footer />}
    </div>
    </div>
  );
}
