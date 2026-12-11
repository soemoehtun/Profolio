import WorkCard from '../components/WorkCard';
import { workExperience } from '../data/experience';

export default function ExperiencePage() {
  return (
    <div className="container">
      <div className="section page-section">
        <div
          className="grid"
          style={{
            gridTemplateColumns: '1fr',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          {workExperience.map((item, index) => (
            <div key={item.id} className="stagger-item">
              <WorkCard item={item} isFirst={index === 0} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
