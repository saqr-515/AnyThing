import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface ArabicResource {
  id: number;
  title: string;
  author: string;
  img: string;
  category: string;
  rating: number;
  desc: string;
}

interface ArabicCategory {
  id: string;
  title: string;
  items: ArabicResource[];
}

const AboutArabic: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('arabic_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('arabic_ratings') || '{}'));
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const categories: ArabicCategory[] = [
    {
      id: 'grammar',
      title: "Grammar & Morphology (النحو والصرف)",
      items: [
        { id: 201, title: "Al-Ajurrumiyya", author: "Ibn Ajurrum", img: "https://images.pexels.com/photos/4019754/pexels-photo-4019754.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Grammar", rating: 5, desc: "A classical introduction to Arabic grammar, essential for every beginner." },
        { id: 202, title: "Alfiyya of Ibn Malik", author: "Ibn Malik", img: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Grammar", rating: 4.9, desc: "A poetic summary of Arabic grammar consisting of a thousand lines." },
        { id: 203, title: "Qatar al-Nada", author: "Ibn Hisham", img: "https://images.pexels.com/photos/5834/nature-grass-leaf-green.jpg?auto=compress&cs=tinysrgb&w=800", category: "Grammar", rating: 4.8, desc: "An intermediate level textbook on Arabic syntax and morphology." },
        { id: 204, title: "Al-Nahw Al-Wadih", author: "Ali Al-Jarim", img: "https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Grammar", rating: 4.7, desc: "Modern and simplified approach to teaching Arabic grammar with exercises." }
      ]
    },
    {
      id: 'literature',
      title: "Literature & Poetry (الأدب والشعر)",
      items: [
        { id: 205, title: "The Mu'allaqat", author: "Various Poets", img: "https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Poetry", rating: 5, desc: "The famous seven pre-Islamic poems that were hung on the Kaaba." },
        { id: 206, title: "Maqamat Al-Hariri", author: "Al-Hariri", img: "https://images.pexels.com/photos/2233416/pexels-photo-2233416.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Literature", rating: 4.8, desc: "A masterpiece of rhymed prose and a landmark in Arabic literature." },
        { id: 207, title: "Diwan Al-Mutanabbi", author: "Al-Mutanabbi", img: "https://images.pexels.com/photos/415071/pexels-photo-415071.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Poetry", rating: 4.9, desc: "The collection of poems by one of the greatest Arab poets of all time." },
        { id: 208, title: "Al-Bayan wa al-Tabyin", author: "Al-Jahiz", img: "https://images.pexels.com/photos/1516983/pexels-photo-1516983.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Rhetoric", rating: 4.7, desc: "A foundational work on eloquence, rhetoric, and Arabic prose." }
      ]
    },
    {
      id: 'calligraphy',
      title: "Arabic Calligraphy (الخط العربي)",
      items: [
        { id: 209, title: "Thuluth Script Guide", author: "Traditional Masters", img: "https://images.pexels.com/photos/1841367/pexels-photo-1841367.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Calligraphy", rating: 4.9, desc: "Detailed guide to the king of scripts, known for its complexity and beauty." },
        { id: 210, title: "Naskh Script Rules", author: "Ottoman Masters", img: "https://images.pexels.com/photos/4019754/pexels-photo-4019754.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Calligraphy", rating: 5, desc: "Mastering the clear and legible script used for copying the Quran." },
        { id: 211, title: "Kufic Art Styles", author: "Historical Archives", img: "https://images.pexels.com/photos/3316933/pexels-photo-3316933.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Calligraphy", rating: 4.8, desc: "Exploring the oldest and most geometric form of Arabic writing." },
        { id: 212, title: "Modern Calligraphy", author: "Contemporary Artists", img: "https://images.pexels.com/photos/1838554/pexels-photo-1838554.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Calligraphy", rating: 4.7, desc: "How Arabic letters are used in modern art and graphic design." }
      ]
    }
  ];

  useEffect(() => {
    localStorage.setItem('arabic_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('arabic_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  };

  const filteredItems = isSearching 
    ? categories.flatMap(c => c.items).filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) setIsSearching(true);
  };

  const renderResourceCard = (item: ArabicResource) => (
    <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 relative group border border-gray-100 flex flex-col h-full">
      <div className="relative h-56">
        <img 
          src={item.img} 
          alt={item.title} 
          className="w-full h-full object-cover" 
        />
        <div className="absolute top-3 left-3">
          <span className="bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
            {item.category}
          </span>
        </div>
        <button 
          onClick={() => toggleFavorite(item.id)}
          className="absolute top-3 right-3 text-xl z-20"
        >
          <i className={`fa-solid fa-heart ${favorites.includes(item.id) ? 'text-red-500' : 'text-white/70 hover:text-red-400'}`}></i>
        </button>
      </div>
      <div className="p-6 flex flex-col flex-grow text-center">
        <h3 className="text-xl font-bold text-gray-800 mb-2 leading-tight">{item.title}</h3>
        <p className="text-emerald-600 text-xs font-bold mb-4">By: {item.author}</p>
        <div className="flex justify-center space-x-1 text-xs mb-4">
          {[1, 2, 3, 4, 5].map(star => (
            <i key={star} className={`fa-solid fa-star ${star <= (ratings[item.id] || Math.round(item.rating)) ? 'text-yellow-400' : 'text-gray-200'}`} onClick={() => setRatings({...ratings, [item.id]: star})}></i>
          ))}
        </div>
        <Link 
          to={`/details/arabic/${item.id}`}
          state={{ item: item }}
          className="mt-auto bg-emerald-50 text-emerald-700 px-6 py-2 rounded-xl hover:bg-emerald-600 hover:text-white transition-all font-bold text-sm"
        >
          View Resource
        </Link>
      </div>
    </div>
  );

  return (
    <div className="about-arabic-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-800 mb-4 tracking-tight">Arabic Language & Sciences</h1>
          <p className="text-gray-500 max-w-2xl mx-auto italic">"Arabic is the language of the Quran and the heart of Islamic civilization."</p>
        </div>

        <div className="max-w-xl mx-auto mb-16">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value === '') setIsSearching(false);
              }}
              placeholder="Search for grammar, poetry or calligraphy..."
              className="w-full px-6 py-4 border-0 rounded-2xl shadow-xl focus:ring-2 focus:ring-emerald-500"
            />
            <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-emerald-600 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>
        </div>

        {isSearching ? (
          <div>
            <div className="flex justify-between items-center mb-8 px-4">
              <h2 className="text-2xl font-black text-gray-800 border-l-4 border-emerald-600 pl-4 uppercase">Search Results</h2>
              <button onClick={() => {setIsSearching(false); setSearchQuery('');}} className="text-red-500 font-bold hover:underline">Clear Search</button>
            </div>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredItems.map(renderResourceCard)}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400 italic">No resources found matching "{searchQuery}"</div>
            )}
          </div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="mb-20">
              <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-emerald-600 pl-4 uppercase tracking-tight">{category.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {category.items.map(renderResourceCard)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AboutArabic;