export default function WorkCard({ item }) {
  return (
    <details className="work-card" name="work-experience">
      <summary className="work-summary">
        <span className="work-name">
          <strong>{item.company}</strong>
          <span>{item.role}</span>
        </span>
        <span className="work-card-meta">
          <span>{item.period}</span>
          {item.location && <span>{item.location}</span>}
        </span>
      </summary>
      <ul className="work-details">
        {item.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </details>
  );
}
