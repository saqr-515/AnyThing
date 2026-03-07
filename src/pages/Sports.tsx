import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface SportItem {
  id: number;
  title: string;
  source: string;
  img: string;
  category: string;
  rating: number;
  date: string;
}

interface SportCategory {
  id: string;
  title: string;
  items: SportItem[];
}

const Sports: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('sports_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('sports_ratings') || '{}'));
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // صور رياضية مباشرة ومستقرة
  const categories: SportCategory[] = [
    {
      id: 'football',
      title: "Football News",
      items: [
        { id: 701, title: "Champions League: Final Match Preparations", source: "UEFA", img: "https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Football", rating: 5, date: "Today" },
        { id: 702, title: "Top 10 Transfers of the Summer Season", source: "Sky Sports", img: "https://images.pexels.com/photos/47730/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Football", rating: 4.8, date: "3h ago" },
        { id: 703, title: "Premier League: Tactical Analysis of Top Teams", source: "BBC Sport", img: "https://images.pexels.com/photos/159767/soccer-football-ball-pitch-159767.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Football", rating: 4.9, date: "6h ago" },
        { id: 704, title: "World Cup Qualifiers: National Teams Update", source: "FIFA", img: "https://images.pexels.com/photos/209652/pexels-photo-209652.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Football", rating: 4.7, date: "Yesterday" }
      ]
    },
    {
      id: 'basketball',
      title: "Basketball & NBA",
      items: [
        { id: 705, title: "NBA Playoffs: Top Performances of the Week", source: "NBA News", img: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Basketball", rating: 5, date: "Today" },
        { id: 706, title: "Training Tips from Professional Basketball Coaches", source: "ESPN", img: "https://images.pexels.com/photos/1080884/pexels-photo-1080884.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Basketball", rating: 4.9, date: "1d ago" },
        { id: 707, title: "Basketball Shoe Technology: 2024 Guide", source: "Nike News", img: "https://images.pexels.com/photos/1500610/pexels-photo-1500610.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Basketball", rating: 4.6, date: "2d ago" },
        { id: 708, title: "International Basketball: European Leagues Update", source: "FIBA", img: "https://images.pexels.com/photos/358042/pexels-photo-358042.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Basketball", rating: 4.5, date: "3d ago" }
      ]
    }
  ];

  useEffect(() => {
    localStorage.setItem('sports_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('sports_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  };

  const filteredItems = isSearching 
    ? categories.flatMap(c => c.items).filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800";
  };

  const renderSportCard = (item: SportItem) => (
    <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-48">
        <img 
          src={item.img} 
          alt={item.title} 
          onError={handleImageError}
          className="w-full h-full object-cover" 
        />
        <div className="absolute top-3 left-3">
          <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter">
            {item.category}
          </span>
        </div>
        <button 
          onClick={() => toggleFavorite(item.id)}
          className="absolute top-3 right-3 text-xl z-20"
        >
          <i className={`fa-solid fa-heart ${favorites.includes(item.id) ? 'text-red-500' : 'text-white/80'}`}></i>
        </button>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-2 text-[10px] text-gray-400 font-bold">
          <span>{item.source}</span>
          <span>{item.date}</span>
        </div>
        <h3 className="text-md font-bold text-gray-800 mb-3 line-clamp-2 leading-tight flex-grow">{item.title}</h3>
        <div className="flex items-center justify-between mt-4">
          <div className="flex space-x-1 text-xs">
            {[1, 2, 3, 4, 5].map(star => (
              <i key={star} className={`fa-solid fa-star ${star <= (ratings[item.id] || Math.round(item.rating)) ? 'text-yellow-400' : 'text-gray-200'}`} onClick={() => setRatings({...ratings, [item.id]: star})}></i>
            ))}
          </div>
          <Link 
            to={`/details/sport/${item.id}`}
            state={{ item: item }}
            className="text-blue-600 font-bold text-xs"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="sports-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black text-center text-gray-800 mb-12 uppercase tracking-tight">Sports World</h1>

        <div className="max-w-xl mx-auto mb-16">
          <div className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearching(e.target.value !== '');
              }}
              placeholder="Search sports news..."
              className="w-full px-6 py-4 border-0 rounded-2xl shadow-xl focus:ring-2 focus:ring-blue-500"
            />
            <i className="fa-solid fa-magnifying-glass absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>

        {isSearching ? (
          <div>
            <h2 className="text-2xl font-bold mb-8 border-l-4 border-blue-600 pl-4">Search Results</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredItems.map(renderSportCard)}
            </div>
          </div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="mb-20">
              <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-blue-600 pl-4 uppercase">{category.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {category.items.map(renderSportCard)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sports;