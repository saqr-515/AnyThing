import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer: React.FC = () => {
  const location = useLocation();

  if (location.pathname !== '/') {
    return (
      <div className="footer" style={{ padding: '20px 0', textAlign: 'center' }}>
        <p className="copyright" style={{ margin: 0, borderTop: 'none' }}>&copy; 2023 Create By <span>SAQR</span></p>
        <div style={{ marginTop: '10px' }}>
          <Link to="/privacy-policy" style={{ color: '#b9b9b9', margin: '0 10px', fontSize: '13px' }}>Privacy Policy</Link>
          <Link to="/terms-of-use" style={{ color: '#b9b9b9', margin: '0 10px', fontSize: '13px' }}>Terms of Use</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="footer">
      <div className="container">
        <div className="box">
          <h3>SAQR</h3>
          <ul className="social">
            <li>
              {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
              <a href="#" className="facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
            </li>
            <li>
              {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
              <a href="#" className="twitter">
                <i className="fab fa-twitter"></i>
              </a>
            </li>
            <li>
              {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
              <a href="#" className="youtube">
                <i className="fab fa-youtube"></i>
              </a>
            </li>
          </ul>
          <p className="text">Your gateway to knowledge in Tech, Books, and Religious Sciences. Explore, Learn, and Grow with SAQR World.</p>
        </div>
        <div className="box">
          <ul className="links">
            <li><Link to="/education">Education</Link></li>
            <li><Link to="/books">Books Library</Link></li>
            <li><Link to="/religious-sciences">Religious Sciences</Link></li>
            <li><Link to="/ai-tools">AI Tools</Link></li>
            <li><Link to="/about-arabic">About Arabic</Link></li>
            <li><Link to="/about-us">About Us</Link></li>
            <li><Link to="/contact-us">Contact Us</Link></li>
          </ul>
        </div>
        <div className="box">
          <div className="line">
            <i className="fas fa-map-marker-alt fa-fw"></i>
            <div className="info">Palestine, Gaza</div>
          </div>
          <div className="line">
            <i className="fas fa-clock fa-fw"></i>
            <div className="info">Business Hours: From 10:00 To 18:00</div>
          </div>
          <div className="line">
            <i className="fas fa-phone-volume fa-fw"></i>
            <div className="info">
              <span>+972598765432</span>
              <span>+970598765432</span>
            </div>
          </div>
        </div>
      </div>
      <p className="copyright">&copy; 2023 Create By <span>SAQR</span></p>
    </div>
  );
};

export default Footer;