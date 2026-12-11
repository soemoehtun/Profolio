export default function WorkCard({ item, isFirst }) {
  return (
    <div className="work-card">
      {isFirst && <h2 className="work-section-label">Work Experience</h2>}
      <div className="card-top">
        <div style={{ flex: 1 }}>
          <span
            className="card-title work-card-anim"
            style={{ fontSize: '15px', color: 'var(--fg)' }}
          >
            {item.company}
          </span>
          <p
            className="work-card-anim"
            style={{
              fontSize: '13px',
              color: '#f2b705',
              fontWeight: 500,
              marginTop: 4,
            }}
          >
            {item.role}
          </p>
          <p
            className="work-card-anim"
            style={{
              fontSize: '12px',
              color: 'var(--muted-faint)',
              marginTop: 2,
            }}
          >
            {item.period}
          </p>
        </div>
      </div>
      <ul style={{ marginTop: 14, paddingLeft: 20, listStyle: 'disc' }}>
        {item.details.map((detail, i) => (
          <li
            key={i}
            className="work-card-anim"
            style={{
              fontSize: '13px',
              color: 'var(--muted)',
              lineHeight: 1.75,
              marginBottom: 4,
            }}
          >
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
}
