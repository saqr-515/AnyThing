import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface ReligiousBook {
  id: string;
  title: string;
  scholar: string;
  img: string;
  category: string;
  rating: number;
  desc: string;
}

interface ReligiousCategory {
  id: string;
  title: string;
  query: string;
  items: ReligiousBook[];
}

const ReligiousSciences: React.FC = () => {
  const [categories, setCategories] = useState<ReligiousCategory[]>([
    { id: 'quran', title: "Quran Studies", query: "subject:Quran", items: [] },
    { id: 'hadith', title: "Hadith & Sunnah", query: "Hadith", items: [] },
    { id: 'fiqh', title: "Islamic Fiqh", query: "Islamic+Fiqh", items: [] },
  ]);

  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>(JSON.parse(localStorage.getItem('rel_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<string, number>>(JSON.parse(localStorage.getItem('rel_ratings') || '{}'));
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<ReligiousBook[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const fetchData = async (query: string, maxResults: number = 4) => {
    try {
      const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=${maxResults}&printType=books`);
      const data = await response.json();
      return data.items ? data.items.map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title,
        scholar: item.volumeInfo.authors ? item.volumeInfo.authors[0] : "Islamic Scholar",
        img: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || "https://images.pexels.com/photos/2233416/pexels-photo-2233416.jpeg?auto=compress&cs=tinysrgb&w=800",
        category: "Religious",
        rating: item.volumeInfo.averageRating || 5,
        desc: item.volumeInfo.description || "Authentic religious resource for deep understanding and knowledge."
      })) : [];
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };

  useEffect(() => {
    const loadData = async () => {
      const updated = await Promise.all(categories.map(async (cat) => {
        const items = await fetchData(cat.query);
        return { ...cat, items };
      }));
      setCategories(updated);
      setLoading(false);
    };
    loadData();
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    const results = await fetchData(searchQuery, 8);
    setSearchResults(results);
  };

  const renderCard = (item: ReligiousBook) => (
    <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col h-full group">
      <div className="relative h-64 overflow-hidden">
        <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        <button onClick={() => toggleFavorite(item.id)} className="absolute top-4 right-4 z-10 text-2xl">
          <i className={`fa-solid fa-heart ${favorites.includes(item.id) ? 'text-red-500' : 'text-white/80'}`}></i>
        </button>
      </div>
      <div className="p-6 flex flex-col flex-grow text-center">
        <h3 className="text-xl font-bold mb-2 line-clamp-2 dark:text-white leading-tight">{item.title}</h3>
        <p className="text-emerald-600 font-bold text-sm mb-4">By: {item.scholar}</p>
        <div className="flex justify-center mb-6">
          {[1,2,3,4,5].map(s => (
            <i key={s} className={`fa-solid fa-star text-xs ${s <= (ratings[item.id] || Math.round(item.rating)) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [item.id]: s})}></i>
          ))}
        </div>
        <Link to={`/details/religious/${item.id}`} state={{ item }} className="mt-auto bg-emerald-600 text-white py-2 rounded-xl font-bold hover:bg-emerald-700 transition-all">
          Learn More
        </Link>
      </div>
    </div>
  );

  return (
    <div className="religious-page py-12 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black text-center mb-12 dark:text-white">Religious Sciences Hub</h1>
        <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-16 relative">
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search for religious books or topics..." className="w-full px-6 py-4 rounded-2xl shadow-xl dark:bg-gray-800 dark:text-white border-0 focus:ring-2 focus:ring-emerald-500" />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 bg-emerald-600 text-white p-3 rounded-xl"><i className="fa-solid fa-magnifying-glass"></i></button>
        </form>

        {isSearching ? (
          <div>
            <div className="flex justify-between items-center mb-8"><h2 className="text-2xl font-bold dark:text-white">Search Results</h2><button onClick={() => setIsSearching(false)} className="text-red-500 font-bold">Clear</button></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">{searchResults.map(renderCard)}</div>
          </div>
        ) : loading ? (
          <div className="text-center py-20 text-xl dark:text-white">Accessing Religious Library...</div>
        ) : (
          categories.map(cat => (
            <div key={cat.id} className="mb-20">
              <h2 className="text-2xl font-black mb-8 border-l-4 border-emerald-600 pl-4 dark:text-white">{cat.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">{cat.items.map(renderCard)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReligiousSciences;