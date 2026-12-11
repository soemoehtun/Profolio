import ScaleLetterText from '../components/ScaleLetterText';
import SocialLinks from '../components/SocialLinks';
import { profile } from '../data/profile';

export default function HomePage({ onNavigate }) {
  return (
    <>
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
          fetchPriority="high"
          decoding="async"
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
    </>
  );
}
