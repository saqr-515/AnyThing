import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface SecurityItem {
  id: number;
  title: string;
  type: string;
  img: string;
  category: string;
  rating: number;
  desc: string;
}

interface SecurityCategory {
  id: string;
  title: string;
  items: SecurityItem[];
}

const Security: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('security_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('security_ratings') || '{}'));
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const categories: SecurityCategory[] = [
    {
      id: 'cyber',
      title: "Cybersecurity & Hacking",
      items: [
        { id: 801, title: "Ethical Hacking Masterclass", type: "Course", img: "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Security", rating: 5, desc: "Learn the fundamentals of ethical hacking and how to protect systems from cyber attacks." },
        { id: 802, title: "Network Security Essentials", type: "Guide", img: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Network", rating: 4.8, desc: "Comprehensive guide to securing your home and office networks from intruders." },
        { id: 803, title: "Malware Analysis Lab", type: "Tools", img: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Malware", rating: 4.9, desc: "Professional environment for analyzing and understanding malicious software." },
        { id: 804, title: "Cloud Security Best Practices", type: "Article", img: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Cloud", rating: 4.7, desc: "Essential security tips and architectural patterns for protecting cloud-based infrastructure and data." }
      ]
    },
    {
      id: 'personal',
      title: "Personal Safety & Privacy",
      items: [
        { id: 805, title: "Password Management Guide", type: "Tips", img: "https://images.pexels.com/photos/2833332/pexels-photo-2833332.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Privacy", rating: 4.9, desc: "Stop using the same passwords! Learn how to manage your digital keys safely." },
        { id: 806, title: "2FA: Two-Factor Authentication", type: "Tutorial", img: "https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Account Security", rating: 5, desc: "The ultimate guide to enabling 2FA on all your social and banking accounts." },
        { id: 807, title: "Safe Browsing Extensions", type: "Tools", img: "https://images.pexels.com/photos/39584/arm-wrist-watch-clock-39584.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Browsing", rating: 4.6, desc: "Protect your browser from trackers, ads, and malicious scripts." },
        { id: 808, title: "VPN: Which one to choose?", type: "Review", img: "https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800", category: "VPN", rating: 4.7, desc: "Honest reviews of the most popular VPN services in 2024." }
      ]
    }
  ];

  useEffect(() => {
    localStorage.setItem('security_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('security_ratings', JSON.stringify(ratings));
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

  const renderSecurityCard = (item: SecurityItem) => (
    <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 relative group border border-gray-100 flex flex-col h-full">
      <div className="relative h-48">
        <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3">
          <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">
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
        <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight flex-grow">{item.title}</h3>
        <p className="text-gray-400 text-xs font-bold mb-4 uppercase tracking-widest">{item.type}</p>
        <div className="flex justify-center space-x-1 text-sm mb-5">
          {[1, 2, 3, 4, 5].map(star => (
            <i key={star} className={`fa-solid fa-star ${star <= (ratings[item.id] || Math.round(item.rating)) ? 'text-yellow-400' : 'text-gray-200'}`} onClick={() => setRatings({...ratings, [item.id]: star})}></i>
          ))}
        </div>
        <Link 
          to={`/details/security/${item.id}`}
          state={{ item: item }}
          className="mt-auto bg-red-50 text-red-600 px-6 py-2 rounded-xl hover:bg-red-600 hover:text-white transition-all font-bold text-sm"
        >
          Protect Now
        </Link>
      </div>
    </div>
  );

  return (
    <div className="security-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-800 mb-4 tracking-tight uppercase">Safety & Security</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Learn how to shield your digital life from threats and maintain ultimate privacy in the connected world.</p>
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
              placeholder="Search for security topics, tools or guides..."
              className="w-full px-6 py-4 border-0 rounded-2xl shadow-xl focus:ring-2 focus:ring-red-500"
            />
            <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-red-600 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>
        </div>

        {isSearching ? (
          <div>
            <h2 className="text-2xl font-black text-gray-800 border-l-4 border-red-600 pl-4 uppercase">Search Results</h2>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredItems.map(renderSecurityCard)}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400 italic">No security topics found matching "{searchQuery}"</div>
            )}
          </div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="mb-20">
              <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-red-600 pl-4 uppercase tracking-tight">{category.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {category.items.map(renderSecurityCard)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Security;