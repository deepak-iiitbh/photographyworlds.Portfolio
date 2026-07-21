import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// ─── Code-split page imports (each page + its gallery data loads on demand) ───
const Home = lazy(() => import('./pages/Home'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const GalleryDetail = lazy(() => import('./pages/GalleryDetail'));
const About = lazy(() => import('./pages/About'));
const Stories = lazy(() => import('./pages/Stories'));
const Contact = lazy(() => import('./pages/Contact'));

// ─── Admin Dashboard code-split imports ───
const Login = lazy(() => import('./pages/admin/Login'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const PortfolioManager = lazy(() => import('./pages/admin/PortfolioManager'));
const GalleryForm = lazy(() => import('./pages/admin/GalleryForm'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

// Minimal loading fallback — matches the luxury brand aesthetic
function PageLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-brand-beige">
      <div className="text-center space-y-4">
        <div className="w-12 h-[1px] bg-brand-gold mx-auto animate-pulse" />
        <span className="text-[9px] uppercase tracking-[0.4em] text-brand-charcoal/40 font-mono block">
          Loading
        </span>
      </div>
    </div>
  );
}

// Premium UX Scroll to top on route change (Lenis-compatible)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Use native scroll reset — Lenis picks this up on its next frame
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  // 🧈 GSAP + Lenis butter-smooth scrolling — active on visitor site, disabled in admin console
  useSmoothScroll(!isAdmin);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-brand-beige text-brand-charcoal selection:bg-brand-light-gold selection:text-brand-charcoal antialiased">
      
      {/* Sticky luxury navigation bar - hidden in admin */}
      {!isAdmin && <Navbar />}

      {/* Dynamic page contents — code-split with Suspense */}
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Visitor routes */}
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/gallery/:slug" element={<GalleryDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Admin routes */}
            <Route path="/admin/login" element={<Login />} />
            
            <Route path="/admin/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/portfolio" element={
              <ProtectedRoute>
                <PortfolioManager />
              </ProtectedRoute>
            } />
            <Route path="/admin/portfolio/create" element={
              <ProtectedRoute>
                <GalleryForm />
              </ProtectedRoute>
            } />
            <Route path="/admin/portfolio/edit/:id" element={
              <ProtectedRoute>
                <GalleryForm />
              </ProtectedRoute>
            } />
            <Route path="/admin/settings" element={
              <ProtectedRoute>
                <AdminSettings />
              </ProtectedRoute>
            } />

            {/* Fallback routing */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>

      {/* Standard premium shared footer - hidden in admin */}
      {!isAdmin && <Footer />}
      
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

