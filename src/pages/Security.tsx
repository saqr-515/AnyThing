import React, { useState, useEffect } from 'react';

interface SecurityItem {
  id: number;
  title: string;
  type: string;
  img: string;
  link: string;
}

interface SecurityCategory {
  id: number;
  title: string;
  items: SecurityItem[];
}

const securityCategories: SecurityCategory[] = [
  {
    id: 1,
    title: "Cybersecurity",
    items: [
      { id: 801, title: "Network Security Basics", type: "Course", img: "course-02.jpg", link: "#" },
      { id: 802, title: "Ethical Hacking", type: "Tutorial", img: "course-03.jpg", link: "#" },
      { id: 803, title: "Malware Analysis", type: "Guide", img: "course-04.jpg", link: "#" },
      { id: 804, title: "Cloud Security", type: "Article", img: "course-05.jpg", link: "#" },
    ]
  },
  {
    id: 2,
    title: "Personal Safety",
    items: [
      { id: 805, title: "Password Management", type: "Tool", img: "course-01.jpg", link: "#" },
      { id: 806, title: "Identity Theft Protection", type: "Guide", img: "course-02.jpg", link: "#" },
      { id: 807, title: "Safe Browsing", type: "Tips", img: "course-03.jpg", link: "#" },
      { id: 808, title: "Mobile Security", type: "App", img: "course-04.jpg", link: "#" },
    ]
  }
];

const Security: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('security_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('security_ratings') || '{}'));

  useEffect(() => {
    localStorage.setItem('security_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('security_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="security-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Safety & Security</h1>
        {securityCategories.map((category) => (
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
                  <p className="text-gray-500 text-sm mb-4">Type: {item.type}</p>
                  <a href={item.link} className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium">
                    Read More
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

export default Security;