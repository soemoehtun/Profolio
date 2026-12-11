import ScaleLetterText from '../components/ScaleLetterText';
import SocialLinks from '../components/SocialLinks';
import { pages, profile } from '../data/profile';

export default function HomePage({
  page,
  menuOpen,
  onToggleMenu,
  onNavigate,
}) {
  return (
    <div className="hero">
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
              onClick={() => onNavigate(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </nav>

      <div className="hero-stage">
        <div className="hero-less-text" aria-hidden="true">
          <ScaleLetterText text={profile.tagline} />
        </div>

        <div className="hero-left">
          <h1 className="hero-left-name">
            <ScaleLetterText text={profile.name} />
          </h1>
          <p>{profile.bio}</p>
          <button
            type="button"
            className="hero-read-more"
            onClick={() => onNavigate('Work Experience')}
          >
            Read More
          </button>
          <div className="hero-left-location">{profile.location}</div>
          <SocialLinks className="hero-left-socials" />
        </div>

        <img
          src={profile.avatar}
          alt={profile.name}
          className="hero-profile-img"
        />
      </div>

      <div className="hero-bottom">
        <SocialLinks className="hero-socials" />
        <div className="hero-info">
          <div className="hero-location">{profile.location}</div>
        </div>
      </div>
    </div>
  );
}
