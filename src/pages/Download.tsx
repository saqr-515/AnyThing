import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface DownloadItem {
  id: number;
  title: string;
  version: string;
  size: string;
  img: string;
  category: string;
  rating: number;
  type: 'exe' | 'zip' | 'pdf' | 'apk';
}

interface DownloadCategory {
  id: string;
  title: string;
  items: DownloadItem[];
}

const Download: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('dl_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('dl_ratings') || '{}'));
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const categories: DownloadCategory[] = [
    {
      id: 'windows',
      title: "Windows Software",
      items: [
        { id: 601, title: "Google Chrome", version: "120.0", size: "95 MB", img: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Google_Chrome_icon_%28February_2022%29.svg", category: "Browsers", rating: 5, type: 'exe' },
        { id: 602, title: "VS Code", version: "1.85", size: "88 MB", img: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg", category: "Development", rating: 4.9, type: 'exe' },
        { id: 603, title: "WinRAR", version: "6.24", size: "3.2 MB", img: "https://www.win-rar.com/fileadmin/winrar-logos/winrar_logo_64x64.png", category: "Utility", rating: 4.7, type: 'exe' },
        { id: 604, title: "VLC Player", version: "3.0.20", size: "42 MB", img: "https://upload.wikimedia.org/wikipedia/commons/e/e1/VLC_Icon.svg", category: "Media", rating: 4.8, type: 'exe' }
      ]
    },
    {
      id: 'mobile',
      title: "Android Apps (APK)",
      items: [
        { id: 605, title: "WhatsApp", version: "2.23", size: "45 MB", img: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg", category: "Social", rating: 4.8, type: 'apk' },
        { id: 606, title: "Telegram", version: "10.3", size: "38 MB", img: "https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg", category: "Social", rating: 4.9, type: 'apk' },
        { id: 607, title: "TikTok", version: "32.1", size: "92 MB", img: "https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg", category: "Entertainment", rating: 4.5, type: 'apk' },
        { id: 608, title: "Instagram", version: "311.0", size: "55 MB", img: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg", category: "Social", rating: 4.7, type: 'apk' }
      ]
    }
  ];

  useEffect(() => {
    localStorage.setItem('dl_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('dl_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  };

  const filteredItems = isSearching 
    ? categories.flatMap(c => c.items).filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const renderDownloadCard = (item: DownloadItem) => (
    <div key={item.id} className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 relative group border border-gray-100">
      <div className="absolute top-4 left-4">
        <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${item.type === 'exe' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
          {item.type}
        </span>
      </div>
      <i 
        className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(item.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
        onClick={() => toggleFavorite(item.id)}
      ></i>
      <div className="overflow-hidden rounded-xl mb-4 h-24 w-24 mx-auto flex items-center justify-center bg-gray-50 p-3">
        <img 
          src={item.img} 
          alt={item.title} 
          className="max-w-full max-h-full object-contain transform group-hover:scale-110 transition-transform duration-300" 
        />
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-1">{item.title}</h3>
      <p className="text-gray-400 text-xs mb-3">Version {item.version} • {item.size}</p>
      
      <div className="flex justify-center space-x-1 text-sm mb-4">
        {[1, 2, 3, 4, 5].map(star => (
          <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[item.id] || Math.round(item.rating)) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [item.id]: star})}></i>
        ))}
      </div>

      <div className="flex gap-2">
        <Link 
          to={`/details/download/${item.id}`}
          state={{ item: { ...item, desc: `Download the latest official version of ${item.title}. Safe, fast, and verified by SAQR-World.` } }}
          className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-xl hover:bg-gray-200 transition-colors text-xs font-bold"
        >
          Details
        </Link>
        <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-xl hover:bg-blue-700 transition-colors text-xs font-bold flex items-center justify-center gap-1">
          <i className="fa-solid fa-download"></i> Get
        </button>
      </div>
    </div>
  );

  return (
    <div className="download-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-800 mb-4">Download Center</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Get the most popular software and applications for all your devices, safely and for free.</p>
        </div>

        <div className="max-w-xl mx-auto mb-16">
          <div className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearching(e.target.value !== '');
              }}
              placeholder="Search for software (e.g. Chrome)..."
              className="w-full px-6 py-4 border-0 rounded-2xl focus:ring-2 focus:ring-blue-500 shadow-xl"
            />
            <i className="fa-solid fa-magnifying-glass absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>

        {isSearching ? (
          <div>
            <h2 className="text-2xl font-bold mb-8 px-4 border-l-4 border-blue-600">Search Results</h2>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredItems.map(renderDownloadCard)}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-500">No software found matching "{searchQuery}"</div>
            )}
          </div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="mb-20">
              <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-blue-600 pl-4">{category.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {category.items.map(renderDownloadCard)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Download;