import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Company {
  id: number;
  name: string;
  industry: string;
  logo: string;
  description: string;
  rating: number;
}

interface CompanyCategory {
  id: string;
  title: string;
  items: Company[];
}

const Companies: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('comp_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('comp_ratings') || '{}'));
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const categories: CompanyCategory[] = [
    {
      id: 'tech',
      title: "Tech Giants",
      items: [
        { id: 901, name: "Apple", industry: "Technology", logo: "https://logo.clearbit.com/apple.com", rating: 5, description: "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories." },
        { id: 902, name: "Google", industry: "Technology", logo: "https://logo.clearbit.com/google.com", rating: 4.9, description: "Google LLC specializes in Internet-related services and products, which include online advertising technologies and search engine." },
        { id: 903, name: "Microsoft", industry: "Software", logo: "https://logo.clearbit.com/microsoft.com", rating: 4.8, description: "Microsoft Corporation develops, manufactures, licenses, supports, and sells computer software, consumer electronics, and personal computers." },
        { id: 904, name: "Amazon", industry: "E-commerce", logo: "https://logo.clearbit.com/amazon.com", rating: 4.7, description: "Amazon.com, Inc. focuses on e-commerce, cloud computing, digital streaming, and artificial intelligence." }
      ]
    },
    {
      id: 'automotive',
      title: "Automotive Leaders",
      items: [
        { id: 905, name: "Tesla", industry: "Automotive", logo: "https://logo.clearbit.com/tesla.com", rating: 4.8, description: "Tesla, Inc. designs and manufactures electric vehicles, battery energy storage from home to grid-scale, and solar panels." },
        { id: 906, name: "Mercedes-Benz", industry: "Automotive", logo: "https://logo.clearbit.com/mercedes-benz.com", rating: 4.9, description: "Mercedes-Benz is known for luxury vehicles, vans, trucks, buses, coaches and ambulances." },
        { id: 907, name: "Toyota", industry: "Automotive", logo: "https://logo.clearbit.com/toyota.com", rating: 4.7, description: "Toyota Motor Corporation is a Japanese multinational automotive manufacturer headquartered in Toyota City." },
        { id: 908, name: "BMW", industry: "Automotive", logo: "https://logo.clearbit.com/bmw.com", rating: 4.8, description: "BMW is a German multinational manufacturer of luxury vehicles and motorcycles." }
      ]
    },
    {
      id: 'fashion',
      title: "Fashion & Lifestyle",
      items: [
        { id: 909, name: "Nike", industry: "Sportswear", logo: "https://logo.clearbit.com/nike.com", rating: 4.9, description: "Nike, Inc. is engaged in the design, development, manufacturing, and worldwide marketing and sales of footwear, apparel, equipment, and accessories." },
        { id: 910, name: "Adidas", industry: "Sportswear", logo: "https://logo.clearbit.com/adidas.com", rating: 4.7, description: "Adidas AG is a German multinational corporation that designs and manufactures shoes, clothing and accessories." },
        { id: 911, name: "Louis Vuitton", industry: "Luxury Fashion", logo: "https://logo.clearbit.com/louisvuitton.com", rating: 4.8, description: "Louis Vuitton Malletier is a high-end French fashion house and luxury goods company." },
        { id: 912, name: "Rolex", industry: "Luxury Watches", logo: "https://logo.clearbit.com/rolex.com", rating: 5, description: "Rolex SA is a British-founded Swiss watch designer and manufacturer based in Geneva." }
      ]
    }
  ];

  useEffect(() => {
    localStorage.setItem('comp_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('comp_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
  };

  const filteredItems = isSearching 
    ? categories.flatMap(c => c.items).filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const renderCompanyCard = (company: Company) => (
    <div key={company.id} className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 relative group border border-gray-100 flex flex-col items-center">
      <i 
        className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(company.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
        onClick={() => toggleFavorite(company.id)}
      ></i>
      <div className="overflow-hidden rounded-full mb-4 h-28 w-28 flex items-center justify-center bg-gray-50 p-4 border border-gray-50 group-hover:border-blue-100 transition-colors">
        <img 
          src={company.logo} 
          alt={company.name} 
          onError={handleImageError}
          className="max-w-full max-h-full object-contain transform group-hover:scale-110 transition-transform duration-300" 
        />
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-1">{company.name}</h3>
      <p className="text-blue-600 text-xs font-bold mb-3 uppercase tracking-wider">{company.industry}</p>
      
      <div className="flex justify-center space-x-1 text-sm mb-5">
        {[1, 2, 3, 4, 5].map(star => (
          <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[company.id] || Math.round(company.rating)) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [company.id]: star})}></i>
        ))}
      </div>

      <Link 
        to={`/details/company/${company.id}`}
        state={{ item: { ...company, title: company.name, img: company.logo, desc: company.description } }}
        className="mt-auto w-full bg-gray-900 text-white py-2 rounded-xl hover:bg-blue-600 transition-all font-bold text-sm"
      >
        Company Profile
      </Link>
    </div>
  );

  return (
    <div className="companies-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-800 mb-4 tracking-tight uppercase">Companies & Brands</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Discover world-leading companies and explore their industries, ratings, and profiles.</p>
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
              placeholder="Search for a brand (e.g. Apple, Nike)..."
              className="w-full px-6 py-4 border-0 rounded-2xl shadow-xl focus:ring-2 focus:ring-blue-600"
            />
            <i className="fa-solid fa-magnifying-glass absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>

        {isSearching ? (
          <div>
            <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-blue-600 pl-4 uppercase">Search Results</h2>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredItems.map(renderCompanyCard)}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400 italic">No companies found matching "{searchQuery}"</div>
            )}
          </div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="mb-20">
              <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-blue-600 pl-4 uppercase tracking-tight">{category.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {category.items.map(renderCompanyCard)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Companies;