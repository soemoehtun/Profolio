import { pages, profile } from '../data/profile';

export default function Navbar({ page, menuOpen, onToggleMenu, onNavigate }) {
  return (
    <div className="container">
      <header className="header">
        <div className="header-inner">
          <button
            type="button"
            className="logo logo-btn"
            onClick={() => onNavigate('Home')}
            aria-label="Go to Home"
          >
            {profile.logo}
          </button>
          <button
            type="button"
            className={'menu-toggle' + (menuOpen ? ' open' : '')}
            onClick={onToggleMenu}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={'nav' + (menuOpen ? ' open' : '')} aria-label="Main navigation">
            {pages.map((p) => (
              <button
                type="button"
                key={p}
                className={page === p ? 'active' : ''}
                onClick={() => onNavigate(p)}
              >
                {p}
              </button>
            ))}
          </nav>
        </div>
      </header>
    </div>
  );
}
