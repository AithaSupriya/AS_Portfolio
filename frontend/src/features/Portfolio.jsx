import { lazy, Suspense, useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import profile from "@/data/profile.json";
import SiteChrome from "@/components/SiteChrome";
import TrackVisit from "@/components/TrackVisit";
import { buildJsonLd } from "@/lib/siteMetadata";
import RouteGate from "./RouteGate.jsx";

const Home = lazy(() => import("@/features/pages/page"));
const About = lazy(() => import("@/features/pages/about/page"));
const Projects = lazy(() => import("@/features/pages/projects/page"));
const Project = lazy(() => import("@/features/pages/project/[id]/page"));
const Contact = lazy(() => import("@/features/pages/contact/page"));
const ComingSoon = lazy(() => import("@/features/pages/coming-soon/page"));
const NotFound = lazy(() => import("@/features/pages/not-found"));
const AdminLayout = lazy(() => import("@/features/pages/admin/(panel)/layout"));
const AdminHome = lazy(() => import("@/features/pages/admin/(panel)/page"));
const AdminLogin = lazy(() => import("@/features/pages/admin/login/page"));
const AddProject = lazy(() => import("@/features/pages/admin/add-project/page"));
const AdminProjects = lazy(() => import("@/features/pages/admin/(panel)/projects/page"));
const AdminAnalytics = lazy(() => import("@/features/pages/admin/(panel)/analytics/page"));
const AdminInquiries = lazy(() => import("@/features/pages/admin/(panel)/inquiries/page"));
const AdminLinks = lazy(() => import("@/features/pages/admin/(panel)/links/page"));
const AdminReviews = lazy(() => import("@/features/pages/admin/(panel)/reviews/page"));
const AdminSettings = lazy(() => import("@/features/pages/admin/(panel)/settings/page"));

export default function Portfolio() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const project = profile.works.find((work) => pathname.replace(/\/$/, "") === `/project/${work.id}`);
    const section = project?.title ?? { "/about": "About", "/projects": "Projects", "/contact": "Contact" }[pathname];
    document.title = section ? `${section} — Aitha Supriya` : "Aitha Supriya — Full Stack Developer";
  }, [pathname]);

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(buildJsonLd())}</script>
      <TrackVisit />
      <SiteChrome />
      <div className="bottom-blur" aria-hidden="true" />
      <Suspense fallback={<p role="status" className="px-6 pt-28 text-white/75">Loading page…</p>}>
        <Routes>
          <Route element={<RouteGate />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route path="project/anahta-ai" element={<Navigate to="/project/anahata-ai" replace />} />
            <Route path="project/:id" element={<Project />} />
            <Route path="contact" element={<Contact />} />
            <Route path="coming-soon" element={<ComingSoon />} />
            <Route path="admin/login" element={<AdminLogin />} />
            <Route path="admin/add-project" element={<AddProject />} />
            <Route path="admin" element={<AdminLayout><Outlet /></AdminLayout>}>
              <Route index element={<AdminHome />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="inquiries" element={<AdminInquiries />} />
              <Route path="links" element={<AdminLinks />} />
              <Route path="reviews" element={<AdminReviews />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
