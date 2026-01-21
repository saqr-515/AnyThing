import React, { useState, useEffect } from 'react';
import SectionCard from '../components/SectionCard';
import { sections, Section } from '../sectionsData';

interface HomeProps {
  searchTerm: string;
}

const Home: React.FC<HomeProps> = ({ searchTerm }) => {
  const filteredSections: Section[] = sections.filter((section: Section) =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { src: "/images/slid1.webp", alt: "First slide" },
    { src: "/images/slid2.jpg", alt: "Second slide" },
    { src: "/images/download.jpeg", alt: "Third slide" },
  ];

  // Auto-play for Carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="home-page py-10">
      {/* Carousel Section */}
      <div className="container mx-auto px-4 mb-12">
        <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-lg group">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full bg-black/50 text-white p-6 text-center backdrop-blur-sm">
                <h3 className="text-2xl font-bold mb-2">SAQR World: A World Without Borders</h3>
                <p className="text-lg">Your guide to Tech, your library for Books, and your sanctuary for Religious Sciences.</p>
              </div>
            </div>
          ))}
          
          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentSlide ? 'bg-white scale-110' : 'bg-white/50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats py-12 mb-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <i className="fa-solid fa-book fa-2x text-blue-600 mb-4"></i>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">500+</h2>
              <p className="text-gray-500 font-medium">Books</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <i className="fa-solid fa-users fa-2x text-blue-600 mb-4"></i>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">10K+</h2>
              <p className="text-gray-500 font-medium">Users</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <i className="fa-solid fa-robot fa-2x text-blue-600 mb-4"></i>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">100+</h2>
              <p className="text-gray-500 font-medium">AI Tools</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSections.map((section) => (
            <div key={section.id} className="transform hover:-translate-y-1 transition-transform duration-300">
              <SectionCard
                title={section.title}
                desc={section.desc}
                img={section.img}
                link={section.link}
              />
            </div>
          ))}
        </div>
        {filteredSections.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-500 text-xl">No sections found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;