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
    <div className="home-page py-10 transition-colors duration-300">
      {/* Carousel Section */}
      <div className="container mx-auto px-4 mb-16">
        <div className="relative w-full h-[450px] rounded-[2rem] overflow-hidden shadow-2xl group border-4 border-white dark:border-gray-800">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[5s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 text-white">
                <h3 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter uppercase">SAQR World</h3>
                <p className="text-lg md:text-xl opacity-90 max-w-2xl leading-relaxed font-medium">
                  Your premium gateway to Technology, Literature, and Religious Sciences. Explore a world without borders.
                </p>
              </div>
            </div>
          ))}
          
          {/* Indicators */}
          <div className="absolute bottom-8 right-12 flex space-x-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 transition-all duration-500 rounded-full ${
                  idx === currentSlide ? 'w-8 bg-blue-500' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section - FIXED: Removed white band background */}
      <div className="stats py-16 mb-20 bg-transparent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 transition-all">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-6">
                <i className="fa-solid fa-book text-2xl"></i>
              </div>
              <h2 className="text-4xl font-black text-gray-800 dark:text-white mb-2">5,000+</h2>
              <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Digital Resources</p>
            </div>
            
            <div className="p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 transition-all">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto mb-6">
                <i className="fa-solid fa-users text-2xl"></i>
              </div>
              <h2 className="text-4xl font-black text-gray-800 dark:text-white mb-2">10,000+</h2>
              <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Active Learners</p>
            </div>

            <div className="p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 transition-all">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 mx-auto mb-6">
                <i className="fa-solid fa-robot text-2xl"></i>
              </div>
              <h2 className="text-4xl font-black text-gray-800 dark:text-white mb-2">100+</h2>
              <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">AI Assistants</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="container mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-black text-gray-800 dark:text-white uppercase tracking-tighter">Explore Categories</h2>
          <div className="h-1 flex-1 bg-gray-200 dark:bg-gray-800 mx-8 rounded-full hidden md:block"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredSections.map((section) => (
            <div key={section.id}>
              <SectionCard
                title={section.title}
                desc={section.desc}
                img={section.img}
                link={section.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;