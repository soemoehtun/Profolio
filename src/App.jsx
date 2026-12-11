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
        {page === 'Project' && <ProjectsPage />}
        {page === 'Work Experience' && <ExperiencePage />}
        {page === 'Certificates' && <CertificatesPage />}
      </main>
    </div>
  );
}
