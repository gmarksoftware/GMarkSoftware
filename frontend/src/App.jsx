import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ExpertModal from './components/ExpertModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import HelpPage from './pages/HelpPage';
import AppDetailPage from './pages/AppDetailPage';
import FourMPlatformPage from './pages/FourMPlatformPage';
import SolutionCategoryPage from './pages/SolutionCategoryPage';
import IndustryPage from './pages/IndustryPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import { APPLICATIONS, findAppOrModule } from './components/ApplicationsGridSection';
import { getModuleById } from './data/modulesRegistry';
import { useAuth } from './lib/AuthContext.jsx';
import Icon from './components/Icon.jsx';
import Auth from './pages/auth/Auth.jsx';
import Admin from './pages/admin/Admin.jsx';

let initialReloadChecked = false;
const isInitialPageReload = () => {
  if (initialReloadChecked) return false;
  initialReloadChecked = true;
  if (typeof performance === 'undefined') return false;
  const navEntries = performance.getEntriesByType ? performance.getEntriesByType('navigation') : [];
  return (
    (navEntries.length > 0 && navEntries[0].type === 'reload') ||
    performance.navigation?.type === 1
  );
};

function PublicWebsite() {
  const location = useLocation();

  // Read route from URL path or hash with base path awareness
  const getRouteInfo = useCallback(() => {
    if (isInitialPageReload()) {
      return { page: 'home', app: null };
    }

    const rawBase = (import.meta.env.BASE_URL || '/').replace(/^\/+|\/+$/g, '');
    let path = window.location.pathname.toLowerCase().replace(/^\/+|\/+$/g, '');

    // Strip repository name if hosted under subfolder (e.g., /markg/ or /markg)
    if (rawBase && path.startsWith(rawBase.toLowerCase())) {
      path = path.slice(rawBase.length).replace(/^\/+/, '');
    } else if (path.startsWith('markg/')) {
      path = path.slice(6).replace(/^\/+/, '');
    } else if (path === 'markg') {
      path = '';
    }

    const hash = window.location.hash.toLowerCase().replace(/^#\/?/, '');
    const full = path || hash;

    if (full === 'about') return { page: 'about', app: null };
    if (full === 'help') return { page: 'help', app: null };
    if (full === 'privacy-policy') return { page: 'privacy-policy', app: null };
    if (full === '4m-platform') return { page: '4m-platform', app: null };
    if (full.startsWith('solutions/')) {
      const slug = full.split('/')[1];
      return { page: 'solution-category', app: slug };
    }
    if (full.startsWith('industries/')) {
      const slug = full.split('/')[1];
      return { page: 'industry', app: slug };
    }
    if (full.startsWith('app/') || full.startsWith('technology/') || full.startsWith('module/')) {
      const parts = full.split('/');
      const slug = parts[1];
      const origin = full.startsWith('technology/') ? 'technology' : (window.history.state?.navigationOrigin || 'solutions');
      const matchedApp = getModuleById(slug) || findAppOrModule(slug) || APPLICATIONS[0];
      return { page: 'app-detail', app: { ...matchedApp, navigationOrigin: origin } };
    }
    return { page: 'home', app: null };
  }, []);

  const initialRoute = getRouteInfo();
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [selectedApp, setSelectedApp] = useState(initialRoute.app);
  const [isExpertModalOpen, setIsExpertModalOpen] = useState(false);
  const [expertModalInitialData, setExpertModalInitialData] = useState({});

  const openExpertModal = (initialData = {}) => {
    setExpertModalInitialData(initialData);
    setIsExpertModalOpen(true);
  };

  // Keep public view synced when React Router navigates back to public routes
  useEffect(() => {
    const route = getRouteInfo();
    setCurrentPage(route.page);
    setSelectedApp(route.app);
  }, [location.pathname, location.hash, getRouteInfo]);

  // Instant scroll-to-top synchronously on every route/view change
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [currentPage, selectedApp?.id, location.pathname, location.hash]);

  // Helper to build canonical URL respecting base
  const getTargetUrl = (target) => {
    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    if (target === 'home' || target === '/' || target === '') {
      return cleanBase;
    }
    const cleanTarget = target.replace(/^\/+/, '');
    return `${cleanBase}${cleanTarget}`;
  };

  // Sync state with browser Back and Forward navigation (popstate event)
  useEffect(() => {
    const handlePopState = () => {
      const route = getRouteInfo();
      setCurrentPage(route.page);
      setSelectedApp(route.app);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [getRouteInfo]);

  // Update page and browser history
  const handleNavigate = (page) => {
    const cleanPage = (page || '').replace(/^\/+/, '');
    if (cleanPage.startsWith('solutions/')) {
      const slug = cleanPage.split('/')[1];
      setSelectedApp(slug);
      setCurrentPage('solution-category');
      window.history.pushState({ page: 'solution-category', slug }, '', getTargetUrl(cleanPage));
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }

    if (cleanPage.startsWith('industries/')) {
      const slug = cleanPage.split('/')[1];
      setSelectedApp(slug);
      setCurrentPage('industry');
      window.history.pushState({ page: 'industry', slug }, '', getTargetUrl(cleanPage));
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }

    if (cleanPage === currentPage && cleanPage !== 'app-detail') return;

    setCurrentPage(cleanPage);
    setSelectedApp(null);
    const targetUrl = getTargetUrl(cleanPage);

    window.history.pushState({ page: cleanPage }, '', targetUrl);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleSelectApp = (app) => {
    const origin = app?.navigationOrigin || 'solutions';
    setSelectedApp({ ...app, navigationOrigin: origin });
    setCurrentPage('app-detail');
    const targetUrl = getTargetUrl(`app/${app.id}`);
    window.history.pushState({ page: 'app-detail', appId: app.id, navigationOrigin: origin }, '', targetUrl);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 w-full overflow-x-clip" style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      {/* Fixed 1440px Desktop Viewport Container */}
      <div className="w-full min-h-screen relative flex flex-col bg-white">
        {/* Sticky Enterprise Navigation Bar */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenExpertModal={() => setIsExpertModalOpen(true)}
          onSelectApp={handleSelectApp}
        />

        {/* Main View Router */}
        <main style={{ minHeight: '100vh' }}>
          {currentPage === 'app-detail' && (
            <AppDetailPage
              app={selectedApp}
              onBack={() => handleNavigate('home')}
              onNavigate={handleNavigate}
              onOpenExpertModal={() => setIsExpertModalOpen(true)}
              onSelectApp={handleSelectApp}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage
              onOpenExpertModal={() => setIsExpertModalOpen(true)}
              onExploreSolutions={() => { }}
            />
          )}

          {currentPage === 'help' && (
            <HelpPage
              onOpenExpertModal={() => setIsExpertModalOpen(true)}
            />
          )}

          {currentPage === '4m-platform' && (
            <FourMPlatformPage
              onOpenExpertModal={() => setIsExpertModalOpen(true)}
            />
          )}

          {currentPage === 'solution-category' && (
            <SolutionCategoryPage
              categorySlug={selectedApp}
              onOpenExpertModal={openExpertModal}
            />
          )}

          {currentPage === 'industry' && (
            <IndustryPage
              industrySlug={selectedApp}
              onOpenExpertModal={openExpertModal}
            />
          )}

          {currentPage === 'privacy-policy' && (
            <PrivacyPolicyPage
              onOpenExpertModal={() => openExpertModal()}
            />
          )}

          {/* Default to HomePage for 'home' or any unrecognized route */}
          {currentPage !== 'app-detail' && currentPage !== 'about' && currentPage !== 'help' && currentPage !== '4m-platform' && currentPage !== 'solution-category' && currentPage !== 'industry' && currentPage !== 'privacy-policy' && (
            <HomePage
              onOpenExpertModal={() => setIsExpertModalOpen(true)}
              onNavigate={handleNavigate}
              onSelectApp={handleSelectApp}
            />
          )}
        </main>

        {/* Enterprise Footer Component */}
        <Footer
          onNavigate={handleNavigate}
          onOpenExpertModal={() => setIsExpertModalOpen(true)}
        />
      </div>

      {/* Interactive Consultation Modal */}
      <ExpertModal
        isOpen={isExpertModalOpen}
        onClose={() => {
          setIsExpertModalOpen(false);
          setExpertModalInitialData({});
        }}
        initialSolutionArea={expertModalInitialData.solutionArea}
        initialMessage={expertModalInitialData.message}
      />
    </div>
  );
}

function PortalShell({ children }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-blue-100 selection:text-blue-900">
      {children}
    </div>
  );
}

function AdminRoute() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <PortalShell>
        <div className="min-h-screen flex items-center justify-center text-[#2563EB]">
          <Icon name="sync" className="animate-spin text-4xl" />
        </div>
      </PortalShell>
    );
  }

  // If unauthenticated, render the administrative login portal directly at /admin
  if (!user) {
    return (
      <PortalShell>
        <Auth initialView="login" isAdminOnly={true} />
      </PortalShell>
    );
  }

  if (user.role !== 'admin' && user.role !== 'super_admin') {
    return (
      <PortalShell>
        <div className="max-w-xl mx-auto px-6 py-32 text-center">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl">
            <h1 className="text-3xl font-extrabold text-[#0F172A] mb-3">Admin Access Only</h1>
            <p className="text-[#475569] mb-6 text-sm">
              You are signed in as <strong className="text-[#0F172A]">{user.email}</strong>, which does not have administrative privileges.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/" className="px-6 py-3 rounded-full border border-slate-200 bg-white text-[#0F172A] font-bold hover:bg-slate-50 transition">
                Back to Website
              </Link>
              <button onClick={() => logout()} className="px-6 py-3 rounded-full border border-red-200 bg-red-50 text-red-600 font-bold hover:bg-red-100 transition cursor-pointer">
                Switch Account
              </button>
            </div>
          </div>
        </div>
      </PortalShell>
    );
  }

  return <Admin onLogout={() => logout()} />;
}

function MetaPixelTracker() {
  const location = useLocation();
  const isFirstMountRef = useRef(true);
  const lastTrackedUrlRef = useRef('');

  useEffect(() => {
    const currentUrl = `${location.pathname}${location.search}${location.hash}`;
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      lastTrackedUrlRef.current = currentUrl;
      return;
    }
    if (currentUrl === lastTrackedUrlRef.current) return;
    lastTrackedUrlRef.current = currentUrl;
    try {
      if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq('track', 'PageView');
      }
    } catch {
      // Ignore tracker errors
    }
  }, [location.pathname, location.search, location.hash]);

  return null;
}

function RefreshToHomeHandler() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const navEntries = typeof performance !== 'undefined' && performance.getEntriesByType
      ? performance.getEntriesByType('navigation')
      : [];
    const isPageReload =
      (navEntries.length > 0 && navEntries[0].type === 'reload') ||
      (typeof performance !== 'undefined' && performance.navigation?.type === 1);

    if (isPageReload) {
      window.scrollTo(0, 0);
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch {
        // Fallback already executed
      }

      const currentPath = window.location.pathname;
      const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '') || '';
      const normalizedPath = base ? currentPath.replace(base, '') : currentPath;

      if ((normalizedPath !== '/' && normalizedPath !== '') || window.location.hash) {
        navigate('/', { replace: true });
      }
    }
  }, []); // Run strictly once on initial browser load/refresh

  // Also ensure normal route changes (location.pathname) still scroll cleanly to the top
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RefreshToHomeHandler />
      <MetaPixelTracker />
      <Routes>
        {/* Internal Admin Routes */}
        <Route path="/admin/*" element={<AdminRoute />} />

        {/* Redirect public LMS and Auth routes cleanly to Home */}
        <Route path="/auth" element={<Navigate to="/" replace />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/register" element={<Navigate to="/" replace />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/profile" element={<Navigate to="/" replace />} />
        <Route path="/my-learning" element={<Navigate to="/" replace />} />
        <Route path="/courses" element={<Navigate to="/" replace />} />
        <Route path="/courses/*" element={<Navigate to="/" replace />} />
        <Route path="/playlists/*" element={<Navigate to="/" replace />} />
        <Route path="/certificates/*" element={<Navigate to="/" replace />} />
        <Route path="/verify-certificate" element={<Navigate to="/" replace />} />
        <Route path="/verify-certificate/*" element={<Navigate to="/" replace />} />

        {/* Corporate Showcase Public Website */}
        <Route path="*" element={<PublicWebsite />} />
      </Routes>
    </>
  );
}
