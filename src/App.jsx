import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import PullCord from './components/PullCord';
import HomePage from './pages/HomePage';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'));

export default function App() {
  const [page, setPage] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved !== null ? saved === 'dark' : true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleNavigate = (nextPage) => {
    setPage(nextPage);
    setMenuOpen(false);
  };

  return (
    <div className="portfolio">
      <div className="pullcord-wrap">
        <PullCord
          onPull={() => setDark((prev) => !prev)}
          pulled={dark}
          ariaLabel={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        />
      </div>

      <Navbar
        page={page}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      <main key={page} className="page-content" tabIndex={0}>
        {page === 'Home' && (
          <section className="hero" aria-label="Home">
            <HomePage onNavigate={handleNavigate} />
          </section>
        )}
        <Suspense fallback={<p className="container page-loading" role="status">Loading…</p>}>
          {page === 'Project' && <ProjectsPage />}
          {page === 'Work Experience' && <ExperiencePage />}
          {page === 'Certificates' && <CertificatesPage />}
        </Suspense>
      </main>
    </div>
  );
}
