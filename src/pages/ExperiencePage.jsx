import WorkCard from '../components/WorkCard';
import { workExperience } from '../data/experience';

export default function ExperiencePage() {
  return (
    <div className="container">
      <section className="section page-section">
        <h2>Work Experience</h2>
        <div className="experience-list">
          {workExperience.map((item) => (
            <WorkCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
