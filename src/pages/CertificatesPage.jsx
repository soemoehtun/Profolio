import { certificates } from '../data/certificates';

export default function CertificatesPage() {
  return (
    <div className="container">
      <div className="section page-section certificate-section">
        <h2>Certificates</h2>
        <div className="grid cert-grid">
          {certificates.map((cert) => (
            <a
              key={cert.id}
              href={cert.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="block cert-card stagger-item"
            >
              <img
                src={cert.image}
                alt={cert.title}
                loading="lazy"
                className="cert-card-img"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
