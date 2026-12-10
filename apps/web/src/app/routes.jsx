import { lazy } from "react";
import { Navigate } from "react-router-dom";

const loaders = {
  "/": () => import("../pages/Home.jsx"),
  "/contact": () => import("../pages/Contact.jsx"),
  "/groupe": () => import("../pages/Groupe.jsx"),
  "/services": () => import("../pages/Services.jsx"),
  "/realisations": () => import("../pages/Realisations.jsx"),
  "/actualites": () => import("../pages/Actualites.jsx"),
  "/outils": () => import("../pages/Outils.jsx"),
  "/fondation": () => import("../pages/Fondation.jsx"),
  "/devis-express": () => import("../pages/DevisExpress.jsx"),
  "/admin": () => import("../pages/admin/AdminDashboard.jsx"),
  "/admin/news": () => import("../pages/admin/AdminNews.jsx"),
  "/admin/projects": () => import("../pages/admin/AdminProjects.jsx"),
  "/admin/foundation": () => import("../pages/admin/AdminFoundation.jsx"),
  "/admin/media": () => import("../pages/admin/AdminMedia.jsx"),
  "/admin/activity": () => import("../pages/admin/AdminActivity.jsx"),
  "/admin/analytics": () => import("../pages/admin/AdminAnalytics.jsx"),
  "/admin/settings": () => import("../pages/admin/AdminSettings.jsx"),
};

export function preloadRoute(pathname) {
  const normalized = pathname !== "/" ? pathname.replace(/\/$/, "") : pathname;
  const loader = loaders[normalized] || Object.entries(loaders)
    .find(([path]) => path !== "/" && normalized.startsWith(`${path}/`))?.[1];
  return loader ? loader().catch(() => undefined) : Promise.resolve();
}

export function preloadLikelyRoutes(pathname) {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const constrainedNetwork = connection?.saveData || /(^|-)2g$|3g$/.test(connection?.effectiveType || "");
  if (constrainedNetwork) return () => {};

  const candidate = pathname.startsWith("/admin")
    ? (pathname === "/admin" ? "/admin/projects" : "/admin")
    : ({
        "/": "/services",
        "/services": "/realisations",
        "/realisations": "/contact",
      }[pathname] || "/contact");
  let cancelled = false;
  const run = () => {
    if (!cancelled && candidate !== pathname) preloadRoute(candidate);
  };
  const id = "requestIdleCallback" in window
    ? window.requestIdleCallback(run, { timeout: 5000 })
    : window.setTimeout(run, 3500);
  return () => {
    cancelled = true;
    if ("cancelIdleCallback" in window) window.cancelIdleCallback(id);
    else window.clearTimeout(id);
  };
}

const Home = lazy(loaders["/"]);
const Contact = lazy(loaders["/contact"]);
const Groupe = lazy(loaders["/groupe"]);
const Services = lazy(loaders["/services"]);
const Realisations = lazy(loaders["/realisations"]);
const Actualites = lazy(loaders["/actualites"]);
const ActualiteDetail = lazy(() => import("../pages/ActualiteDetail.jsx"));
const Fondation = lazy(loaders["/fondation"]);
const RealisationDetail = lazy(() => import("../pages/RealisationDetail.jsx"));
const GboroDetail = lazy(() => import("../pages/GboroDetail.jsx"));
const KavelyoDetail = lazy(() => import("../pages/KavelyoDetail.jsx"));
const BookinDetail = lazy(() => import("../pages/BookinDetail.jsx"));
const AuditExpress = lazy(() => import("../pages/AuditExpress.jsx"));
const DevisExpress = lazy(loaders["/devis-express"]);
const CahierDesCharges = lazy(() => import("../pages/CahierDesCharges.jsx"));
const DiagnosticVisibilite = lazy(() => import("../pages/DiagnosticVisibilite.jsx"));
const CalculateurROI = lazy(() => import("../pages/CalculateurROI.jsx"));
const PlanTransformation = lazy(() => import("../pages/PlanTransformation.jsx"));
const Outils = lazy(loaders["/outils"]);
const SeoServiceLanding = lazy(() => import("../pages/SeoServiceLanding.jsx"));

const AdminLogin = lazy(() => import("../components/admin/AdminLogin.jsx"));
const AdminQuotes = lazy(() => import("../components/admin/AdminQuotes.jsx"));
const RequireAdmin = lazy(() => import("../components/admin/RequireAdmin.jsx"));
const AdminLayout = lazy(() => import("../pages/admin/AdminLayout.jsx"));
const AdminNews = lazy(loaders["/admin/news"]);
const AdminNewsForm = lazy(() => import("../pages/admin/AdminNewsForm.jsx"));
const AdminProjects = lazy(loaders["/admin/projects"]);
const AdminFoundation = lazy(loaders["/admin/foundation"]);
const AdminDashboard = lazy(loaders["/admin"]);
const AdminProjectsForm = lazy(() => import("../pages/admin/AdminProjectsForm.jsx"));
const AdminFoundationForm = lazy(() => import("../pages/admin/AdminFoundationForm.jsx"));
const AdminSettings = lazy(loaders["/admin/settings"]);
const AdminMedia = lazy(loaders["/admin/media"]);
const AdminActivity = lazy(loaders["/admin/activity"]);
const AdminAnalytics = lazy(loaders["/admin/analytics"]);
const AdminForgotPassword = lazy(() => import("../pages/admin/AdminForgotPassword.jsx"));
const AdminResetPassword = lazy(() => import("../pages/admin/AdminResetPassword.jsx"));



export const routes = [
  { path: "/", element: <Home /> },
   // ADMIN
  { path: "/admin/login", element: <AdminLogin /> },
  { path: "/admin/forgot-password", element: <AdminForgotPassword /> },
  { path: "/admin/reset-password", element: <AdminResetPassword /> },
  {
    path: "/admin",
    element: (
      <RequireAdmin>
        <AdminLayout />
      </RequireAdmin>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "quotes", element: <AdminQuotes /> },
      { path: "news", element: <AdminNews /> },
      { path: "news/new", element: <AdminNewsForm mode="create" /> },
      { path: "news/:id/edit", element: <AdminNewsForm mode="edit" /> },
      { path: "projects", element: <AdminProjects /> },
      { path: "projects/new", element: <AdminProjectsForm mode="create" /> },
      { path: "projects/:id/edit", element: <AdminProjectsForm mode="edit" /> },
      { path: "foundation", element: <AdminFoundation /> },
      { path: "foundation/new", element: <AdminFoundationForm mode="create" /> },
      { path: "foundation/:id/edit", element: <AdminFoundationForm mode="edit" /> },
      { path: "settings", element: <AdminSettings /> },
      { path: "media", element: <AdminMedia /> },
      { path: "activity", element: <AdminActivity /> },
      { path: "analytics", element: <AdminAnalytics /> },
    ]
  },

  { path: "/groupe", element: <Groupe /> },
  { path: "/services", element: <Services /> },
  { path: "/actualites", element: <Actualites /> },
  { path: "/actualites/:slug", element: <ActualiteDetail /> },
  { path: "/realisations", element: <Realisations /> },
  { path: "/realisations/gboro", element: <GboroDetail /> },
  { path: "/realisations/kavelyo", element: <KavelyoDetail /> },
  { path: "/realisations/bookin", element: <BookinDetail /> },
  { path: "/realisations/jalonis", element: <Navigate to="/realisations/kavelyo" replace /> },
  { path: "/realisations/:slug", element: <RealisationDetail /> },
  { path: "/audit-express", element: <AuditExpress /> },
  { path: "/devis-express", element: <DevisExpress /> },
  { path: "/cahier-des-charges", element: <CahierDesCharges /> },
  { path: "/diagnostic-visibilite", element: <DiagnosticVisibilite /> },
  { path: "/calculateur-roi", element: <CalculateurROI /> },
  { path: "/plan-transformation", element: <PlanTransformation /> },
  { path: "/outils", element: <Outils /> },
  { path: "/creation-site-web-abidjan", element: <SeoServiceLanding /> },
  { path: "/developpement-application-web-mobile", element: <SeoServiceLanding /> },
  { path: "/transformation-digitale-cote-ivoire", element: <SeoServiceLanding /> },
  { path: "/production-audiovisuelle-abidjan", element: <SeoServiceLanding /> },
  { path: "/contact", element: <Contact /> },
  { path: "/fondation", element: <Fondation /> }
];
