import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => (
  <footer className="bg-gray-900 text-gray-300 mt-0">
    <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 className="text-white text-xl font-bold mb-3">SAQR World</h3>
        <p className="text-sm leading-relaxed">
          A small, honest library of trusted free resources for learning, reading,
          AI tools and developer downloads.
        </p>
        <div className="flex space-x-4 mt-4">
          <a href="https://github.com/saqr-515" target="_blank" rel="noopener noreferrer" aria-label="SAQR on GitHub" className="text-gray-300 hover:text-white text-xl">
            <i className="fa-brands fa-github" aria-hidden="true"></i>
          </a>
          <a href="https://www.linkedin.com/in/mohammed-debes" target="_blank" rel="noopener noreferrer" aria-label="Mohammed Debes on LinkedIn" className="text-gray-300 hover:text-white text-xl">
            <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
          </a>
          <a href="https://www.instagram.com/saqr1eng/" target="_blank" rel="noopener noreferrer" aria-label="SAQR on Instagram" className="text-gray-300 hover:text-white text-xl">
            <i className="fa-brands fa-instagram" aria-hidden="true"></i>
          </a>
        </div>
      </div>
      <nav aria-label="Footer">
        <h3 className="text-white font-bold mb-3">Sections</h3>
        <ul className="space-y-2 text-sm list-none p-0">
          <li><Link to="/education" className="text-gray-300 hover:text-white no-underline">Education</Link></li>
          <li><Link to="/books" className="text-gray-300 hover:text-white no-underline">Books &amp; Reading</Link></li>
          <li><Link to="/ai-tools" className="text-gray-300 hover:text-white no-underline">AI Tools</Link></li>
          <li><Link to="/downloads" className="text-gray-300 hover:text-white no-underline">Developer Downloads</Link></li>
        </ul>
      </nav>
      <nav aria-label="About">
        <h3 className="text-white font-bold mb-3">About</h3>
        <ul className="space-y-2 text-sm list-none p-0">
          <li><Link to="/about-us" className="text-gray-300 hover:text-white no-underline">About Us</Link></li>
          <li><Link to="/contact-us" className="text-gray-300 hover:text-white no-underline">Contact</Link></li>
          <li><Link to="/privacy-policy" className="text-gray-300 hover:text-white no-underline">Privacy Policy</Link></li>
          <li><Link to="/terms-of-use" className="text-gray-300 hover:text-white no-underline">Terms of Use</Link></li>
        </ul>
        <p className="text-sm mt-4">
          <i className="fa-solid fa-location-dot mr-1" aria-hidden="true"></i>
          Gaza, Palestine
        </p>
      </nav>
    </div>
    <p className="text-center text-sm text-gray-400 border-t border-gray-800 py-4 m-0">
      © {new Date().getFullYear()} SAQR World · Created by Mohammed (SAQR)
    </p>
  </footer>
);

export default Footer;
