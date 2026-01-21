import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ searchTerm, setSearchTerm }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // دالة للتحقق من الرابط النشط لتلوينه
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <Link to="/" className="flex items-center text-2xl font-bold text-blue-600 no-underline hover:text-blue-700 transition-colors">
            <i className="fa-solid fa-earth-americas mr-2"></i>
            SAQR World
          </Link>

          {/* Desktop Menu (Hidden on Mobile) */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Navigation Links */}
            <div className="flex space-x-6">
              <Link 
                to="/" 
                className={`text-base font-medium transition-colors no-underline ${isActive('/') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                Home
              </Link>
              <Link 
                to="/about-us" 
                className={`text-base font-medium transition-colors no-underline ${isActive('/about-us') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                About Us
              </Link>
              <Link 
                to="/contact-us" 
                className={`text-base font-medium transition-colors no-underline ${isActive('/contact-us') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                Contact Us
              </Link>
            </div>
            
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-64 transition-all text-sm"
              />
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>
          </div>

          {/* Mobile Menu Button (Visible only on Mobile) */}
          <button 
            className="md:hidden text-gray-600 focus:outline-none p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2">
            <div className="flex flex-col space-y-2 pt-4">
              <Link 
                to="/" 
                className={`px-4 py-2 rounded-md text-base font-medium no-underline ${isActive('/') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/about-us" 
                className={`px-4 py-2 rounded-md text-base font-medium no-underline ${isActive('/about-us') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link 
                to="/contact-us" 
                className={`px-4 py-2 rounded-md text-base font-medium no-underline ${isActive('/contact-us') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </Link>
              {/* Mobile Search */}
              <div className="px-4 pt-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                  />
                  <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
