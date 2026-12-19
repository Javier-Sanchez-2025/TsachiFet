import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AccessibilityMenu from '../components/AccessibilityMenu';
import AppNavbar from '../components/AppNavbar';
import Footer from '../components/Footer';

/** Estructura común: enlace para saltar al contenido, navbar, contenido, footer y menú de accesibilidad. */
export default function MainLayout() {
  const { pathname, hash } = useLocation();

  // Al cambiar de página volvemos arriba (salvo que haya un ancla #seccion).
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Enlaces internos como #section-0: desplazarse hasta esa sección.
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [pathname, hash]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <AppNavbar />
      <main id="main-content" className="flex-grow-1" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <AccessibilityMenu />
    </div>
  );
}
