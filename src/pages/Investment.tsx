import React, { useState, useEffect } from 'react';

interface InvestmentItem {
  id: number;
  title: string;
  category: string;
  img: string;
  link: string;
}

interface InvestmentCategory {
  id: number;
  title: string;
  items: InvestmentItem[];
}

const investmentCategories: InvestmentCategory[] = [
  {
    id: 1,
    title: "Real Estate",
    items: [
      { id: 901, title: "Modern Apartments", category: "Residential", img: "course-01.jpg", link: "#" },
      { id: 902, title: "Commercial Spaces", category: "Commercial", img: "course-02.jpg", link: "#" },
      { id: 903, title: "Luxury Villas", category: "Luxury", img: "course-03.jpg", link: "#" },
      { id: 904, title: "Land Investments", category: "Land", img: "course-04.jpg", link: "#" },
    ]
  },
  {
    id: 2,
    title: "Financial Markets",
    items: [
      { id: 905, title: "Stock Market Guide", category: "Stocks", img: "course-05.jpg", link: "#" },
      { id: 906, title: "Crypto Trends", category: "Crypto", img: "course-01.jpg", link: "#" },
      { id: 907, title: "Mutual Funds", category: "Funds", img: "course-02.jpg", link: "#" },
      { id: 908, title: "Forex Trading", category: "Forex", img: "course-03.jpg", link: "#" },
    ]
  }
];

const Investment: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('investment_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('investment_ratings') || '{}'));

  useEffect(() => {
    localStorage.setItem('investment_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('investment_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="investment-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Investment Opportunities</h1>
        {investmentCategories.map((category) => (
          <div key={category.id} className="mb-16">
            <h2 className="text-2xl font-bold mb-6 pl-4 border-l-4 border-blue-600 text-gray-800">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.items.map((item) => (
                <div key={item.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group">
                  <i 
                    className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(item.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
                    onClick={() => toggleFavorite(item.id)}
                  ></i>
                  <div className="overflow-hidden rounded-lg mb-4 h-48 w-full">
                    <img src={`/images/${item.img}`} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1" title={item.title}>{item.title}</h3>
                  <div className="flex justify-center space-x-1 text-sm mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[item.id] || 0) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [item.id]: star})}></i>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mb-4">Category: {item.category}</p>
                  <a href={item.link} className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium">
                    View Details
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Investment;