import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './css/framework.css';
import './css/master.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Education from './pages/Education';
import AboutArabic from './pages/AboutArabic';
import ReligiousSciences from './pages/ReligiousSciences';
import Books from './pages/Books';
import Sports from './pages/Sports';
import Games from './pages/Games';
import AiTools from './pages/AiTools';
import Security from './pages/Security';
import Investment from './pages/Investment';
import Movies from './pages/Movies';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import ItemDetails from './pages/ItemDetails';
const Download = () => <div>Download Page</div>;
const Companies = () => <div>Companies Page</div>;

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');

  return (
    <Router>
      <div className="page">
        <div className="content w-full">
          <Navbar 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home searchTerm={searchTerm} />} />
              <Route path="/education" element={<Education />} />
              <Route path="/about-arabic" element={<AboutArabic />} />
              <Route path="/religious-sciences" element={<ReligiousSciences />} />
              <Route path="/books" element={<Books />} />
              <Route path="/sports" element={<Sports />} />
              <Route path="/games" element={<Games />} />
              <Route path="/ai-tools" element={<AiTools />} />
              <Route path="/security" element={<Security />} />
              <Route path="/investment" element={<Investment />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/download" element={<Download />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-use" element={<TermsOfUse />} />
              <Route path="/details/:type/:id" element={<ItemDetails />} />
            </Routes>
          </div>
        </div>
        <Footer />
        <ScrollToTop />
      </div>
    </Router>
  );
}

export default App;