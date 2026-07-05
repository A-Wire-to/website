import { Link } from 'react-router-dom';

const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">🌐</span>
              A wire to...
            </div>
            <p>
              A free, open-source language learning platform. Learn naturally by
              living the language.
            </p>
          </div>

          <div className="footer-column">
            <h4>Product</h4>
            <Link to={`${BASE}/features`}>Features</Link>
            <Link to={`${BASE}/download`}>Download</Link>
            <Link to={`${BASE}/pricing`}>Pricing</Link>
          </div>

          <div className="footer-column">
            <h4>Resources</h4>
            <a
              href="https://github.com/A-Wire-to/language-learning-platform-server"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://github.com/A-Wire-to/language-learning-platform-server/blob/release/README.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
            <Link to={`${BASE}/about`}>Contributing</Link>
          </div>

          <div className="footer-column">
            <h4>Legal</h4>
            <a
              href="https://github.com/A-Wire-to/language-learning-platform-server/blob/release/README.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              License
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} A wire to... All rights reserved.</p>
          <p>Free. Open Source. Forever.</p>
        </div>
      </div>
    </footer>
  );
}
