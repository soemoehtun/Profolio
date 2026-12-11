import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import PullCord from './components/PullCord';
import { pages } from './data/profile';
import CertificatesPage from './pages/CertificatesPage';
import ExperiencePage from './pages/ExperiencePage';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';

export default function App() {
  const scrollRef = useRef(null);
  const [page, setPage] = useState(pages[0]);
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
    setMenuOpen(false);
    requestAnimationFrame(() => {
      const scroller = scrollRef.current;
      const section = scroller?.children[pages.indexOf(nextPage)];
      if (section) scroller.scrollTo({ top: section.offsetTop });
    });
  };

  const handleScroll = (event) => {
    const { children, scrollTop, clientHeight } = event.currentTarget;
    const activeLine = scrollTop + clientHeight / 3;
    const activeIndex = Array.from(children).findLastIndex(
      (section) => section.offsetTop <= activeLine
    );
    setPage(pages[Math.max(0, activeIndex)]);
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

      <main className="portfolio-scroll" ref={scrollRef} onScroll={handleScroll} tabIndex={0}>
        <section className="hero" aria-label={pages[0]}>
          <HomePage onNavigate={handleNavigate} />
        </section>
        <section aria-label={pages[1]}>
          <ProjectsPage />
        </section>
        <section aria-label={pages[2]}>
          <ExperiencePage />
        </section>
        <section aria-label={pages[3]}>
          <CertificatesPage />
        </section>
      </main>
    </div>
  );
}
