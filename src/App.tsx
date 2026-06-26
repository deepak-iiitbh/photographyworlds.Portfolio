import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import GalleryDetail from './pages/GalleryDetail';
import About from './pages/About';
import Stories from './pages/Stories';
import Contact from './pages/Contact';

// Premium UX Scroll to top on route change (Lenis-compatible)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Use native scroll reset — Lenis picks this up on its next frame
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  // 🧈 GSAP + Lenis butter-smooth scrolling — active globally
  useSmoothScroll();

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col justify-between bg-brand-beige text-brand-charcoal selection:bg-brand-light-gold selection:text-brand-charcoal antialiased">
        
        {/* Sticky luxury navigation bar */}
        <Navbar />

        {/* Dynamic page contents */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/gallery/:slug" element={<GalleryDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback routing */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Standard premium shared footer */}
        <Footer />
        
      </div>
    </Router>
  );
}
