import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import PullCord from './components/PullCord';
import CertificatesPage from './pages/CertificatesPage';
import ExperiencePage from './pages/ExperiencePage';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';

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

  const isHome = page === 'Home';

  useEffect(() => {
    document.body.classList.toggle('hero-active', isHome);
    return () => document.body.classList.remove('hero-active');
  }, [isHome]);

  const handleNavigate = (nextPage) => {
    setPage(nextPage);
    setMenuOpen(false);
  };

  return (
    <>
      <div className="pullcord-wrap">
        <PullCord
          onPull={() => setDark((prev) => !prev)}
          pulled={dark}
          ariaLabel={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        />
      </div>

      {isHome ? (
        <HomePage
          page={page}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((prev) => !prev)}
          onNavigate={handleNavigate}
        />
      ) : (
        <div className="page-wrap">
          <Navbar
            page={page}
            menuOpen={menuOpen}
            onToggleMenu={() => setMenuOpen((prev) => !prev)}
            onNavigate={handleNavigate}
          />
          <main className="page-content">
            {page === 'Project' && <ProjectsPage />}
            {page === 'Work Experience' && <ExperiencePage />}
            {page === 'Certificates' && <CertificatesPage />}
          </main>
        </div>
      )}
    </>
  );
}
