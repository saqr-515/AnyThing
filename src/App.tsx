import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import './css/framework.css';
import './css/master.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import ResourceSection from './pages/ResourceSection';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';

const NotFound: React.FC = () => (
  <main className="py-16 bg-gray-50 min-h-screen text-center">
    <h1 className="text-5xl font-bold text-gray-800 mb-4">404</h1>
    <p className="text-gray-500 mb-6">This page does not exist in SAQR World.</p>
    <Link to="/" className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full no-underline">
      Back to home
    </Link>
  </main>
);

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');

  return (
    <Router>
      <div className="page">
        <div className="content w-full">
          <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home searchTerm={searchTerm} />} />
              <Route path="/education" element={<ResourceSection categoryId="education" />} />
              <Route path="/books" element={<ResourceSection categoryId="books" />} />
              <Route path="/ai-tools" element={<ResourceSection categoryId="ai-tools" />} />
              <Route path="/downloads" element={<ResourceSection categoryId="downloads" />} />
              {/* Legacy sections now redirect to the closest focused section */}
              <Route path="/download" element={<Navigate to="/downloads" replace />} />
              <Route path="/about-arabic" element={<Navigate to="/books" replace />} />
              <Route path="/religious-sciences" element={<Navigate to="/books" replace />} />
              <Route path="/sports" element={<Navigate to="/" replace />} />
              <Route path="/games" element={<Navigate to="/" replace />} />
              <Route path="/companies" element={<Navigate to="/ai-tools" replace />} />
              <Route path="/investment" element={<Navigate to="/" replace />} />
              <Route path="/security" element={<Navigate to="/education" replace />} />
              <Route path="/movies" element={<Navigate to="/" replace />} />
              <Route path="/details/:type/:id" element={<Navigate to="/" replace />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-use" element={<TermsOfUse />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
        <Footer />
        <ScrollToTop />
      </div>
    </Router>
  );
};

export default App;
