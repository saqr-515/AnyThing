import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface NavbarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const links = [
  { to: '/', label: 'Home' },
  { to: '/education', label: 'Education' },
  { to: '/books', label: 'Books' },
  { to: '/ai-tools', label: 'AI Tools' },
  { to: '/downloads', label: 'Downloads' },
  { to: '/about-us', label: 'About' },
  { to: '/contact-us', label: 'Contact' },
];

const Navbar: React.FC<NavbarProps> = ({ searchTerm, setSearchTerm }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path: string) => location.pathname === path;

  const onSearch = (value: string) => {
    setSearchTerm(value);
    if (location.pathname !== '/') navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50" aria-label="Main">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center text-2xl font-bold text-blue-600 no-underline hover:text-blue-700 transition-colors">
            <i className="fa-solid fa-earth-americas mr-2" aria-hidden="true"></i>
            SAQR World
          </Link>

          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex space-x-4">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={isActive(link.to) ? 'page' : undefined}
                  className={`text-base font-medium transition-colors no-underline ${isActive(link.to) ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="relative">
              <label className="sr-only" htmlFor="site-search">Search SAQR World</label>
              <input
                id="site-search"
                type="search"
                placeholder="Search resources…"
                value={searchTerm}
                onChange={(e) => onSearch(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-56 transition-all text-sm"
              />
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" aria-hidden="true"></i>
            </div>
          </div>

          <button
            type="button"
            className="lg:hidden text-gray-600 focus:outline-none p-2 bg-transparent border-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`} aria-hidden="true"></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100 mt-2">
            <div className="flex flex-col space-y-2 pt-4">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={isActive(link.to) ? 'page' : undefined}
                  className={`px-4 py-2 rounded-md text-base font-medium no-underline ${isActive(link.to) ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 pt-2">
                <label className="sr-only" htmlFor="site-search-mobile">Search SAQR World</label>
                <input
                  id="site-search-mobile"
                  type="search"
                  placeholder="Search resources…"
                  value={searchTerm}
                  onChange={(e) => onSearch(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 text-sm"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
