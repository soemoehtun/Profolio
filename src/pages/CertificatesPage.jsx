import { certificates } from '../data/certificates';

export default function CertificatesPage() {
  return (
    <div className="container">
      <section className="section page-section">
        <h2>Certificates</h2>
        <div className="grid cert-grid">
          {certificates.map((cert) => (
            <a
              key={cert.id}
              href={cert.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="block cert-card stagger-item"
              aria-label={cert.title + ' (PDF)'}
            >
              <img
                src={cert.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="cert-card-img"
              />
              <span className="cert-card-title">{cert.title}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
