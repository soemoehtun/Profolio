import { pages, profile } from '../data/profile';

export default function Navbar({ page, menuOpen, onToggleMenu, onNavigate }) {
  return (
    <nav className="hero-nav" aria-label="Main navigation">
      <button
        type="button"
        className="hero-logo logo-btn"
        onClick={() => onNavigate('Home')}
        aria-label="Go to Home"
      >
        {profile.logo}
      </button>
      <div className="hero-nav-right">
        <button
          type="button"
          className={'hero-menu-toggle' + (menuOpen ? ' open' : '')}
          onClick={onToggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className={'hero-links' + (menuOpen ? ' open' : '')}>
        {pages.map((p) => (
          <button
            type="button"
            key={p}
            className={page === p ? 'active' : ''}
            aria-current={page === p ? 'page' : undefined}
            onClick={() => onNavigate(p)}
          >
            {p}
          </button>
        ))}
      </div>
    </nav>
  );
}
