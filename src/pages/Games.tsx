import React, { useState, useEffect } from 'react';

interface Game {
  id: number;
  title: string;
  studio: string;
  img: string;
  link: string;
}

interface GameCategory {
  id: number;
  title: string;
  games: Game[];
}

const gameCategories: GameCategory[] = [
  {
    id: 1,
    title: "Action & Adventure",
    games: [
      { id: 501, title: "Elden Ring", studio: "FromSoftware", img: "course-04.jpg", link: "#" },
      { id: 502, title: "God of War", studio: "Santa Monica", img: "course-03.jpg", link: "#" },
      { id: 503, title: "Spider-Man 2", studio: "Insomniac", img: "course-02.jpg", link: "#" },
      { id: 504, title: "Zelda: TOTK", studio: "Nintendo", img: "course-01.jpg", link: "#" },
    ]
  },
  {
    id: 2,
    title: "Strategy & RPG",
    games: [
      { id: 505, title: "Baldur's Gate 3", studio: "Larian", img: "course-05.jpg", link: "#" },
      { id: 506, title: "Civilization VI", studio: "Firaxis", img: "course-01.jpg", link: "#" },
      { id: 507, title: "Starfield", studio: "Bethesda", img: "course-02.jpg", link: "#" },
      { id: 508, title: "Cyberpunk 2077", studio: "CD Projekt", img: "course-03.jpg", link: "#" },
    ]
  }
];

const Games: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('games_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('games_ratings') || '{}'));

  useEffect(() => {
    localStorage.setItem('games_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('games_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="games-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Gaming Zone</h1>
        {gameCategories.map((category) => (
          <div key={category.id} className="mb-16">
            <h2 className="text-2xl font-bold mb-6 pl-4 border-l-4 border-blue-600 text-gray-800">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.games.map((game) => (
                <div key={game.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group">
                  <i 
                    className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(game.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
                    onClick={() => toggleFavorite(game.id)}
                  ></i>
                  <div className="overflow-hidden rounded-lg mb-4 h-48 w-full">
                    <img src={`/images/${game.img}`} alt={game.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1" title={game.title}>{game.title}</h3>
                  <div className="flex justify-center space-x-1 text-sm mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[game.id] || 0) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [game.id]: star})}></i>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mb-4">Studio: {game.studio}</p>
                  <a href={game.link} className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium">
                    Play Now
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

export default Games;