import React, { useState, useEffect } from 'react';

interface ReligiousItem {
  id: number;
  title: string;
  scholar: string;
  img: string;
  link: string;
}

interface ReligiousCategory {
  id: number;
  title: string;
  items: ReligiousItem[];
}

const religiousCategories: ReligiousCategory[] = [
  {
    id: 1,
    title: "Quranic Studies",
    items: [
      { id: 301, title: "Tafsir Ibn Kathir", scholar: "Ibn Kathir", img: "course-01.jpg", link: "#" },
      { id: 302, title: "Tajweed Rules", scholar: "Various", img: "course-02.jpg", link: "#" },
      { id: 303, title: "Ulum al-Quran", scholar: "Al-Suyuti", img: "course-03.jpg", link: "#" },
      { id: 304, title: "Quranic Arabic", scholar: "Institute", img: "course-04.jpg", link: "#" },
    ]
  },
  {
    id: 2,
    title: "Hadith & Fiqh",
    items: [
      { id: 305, title: "Sahih Al-Bukhari", scholar: "Al-Bukhari", img: "course-05.jpg", link: "#" },
      { id: 306, title: "Riyad as-Salihin", scholar: "Al-Nawawi", img: "course-01.jpg", link: "#" },
      { id: 307, title: "Fiqh of Worship", scholar: "Various", img: "course-02.jpg", link: "#" },
      { id: 308, title: "40 Hadith", scholar: "Al-Nawawi", img: "course-03.jpg", link: "#" },
    ]
  }
];

const ReligiousSciences: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('religious_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('religious_ratings') || '{}'));

  useEffect(() => {
    localStorage.setItem('religious_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('religious_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="religious-sciences-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Religious Sciences</h1>
        {religiousCategories.map((category) => (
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
                  <p className="text-gray-500 text-sm mb-4">Scholar: {item.scholar}</p>
                  <a href={item.link} className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium">
                    Learn More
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

export default ReligiousSciences;