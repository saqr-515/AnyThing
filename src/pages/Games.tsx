import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Game {
  id: number;
  title: string;
  studio: string;
  img: string;
  category: string;
  rating: number;
  desc: string;
}

interface GameCategory {
  id: string;
  title: string;
  items: Game[];
}

const Games: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('games_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('games_ratings') || '{}'));
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // بيانات ألعاب حقيقية وصور واقعية
  const categories: GameCategory[] = [
    {
      id: 'action',
      title: "Action & Adventure",
      items: [
        { id: 501, title: "Elden Ring", studio: "FromSoftware", img: "https://images.pexels.com/photos/735911/pexels-photo-735911.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Action", rating: 5, desc: "An epic action-RPG set in a world created by Hidetaka Miyazaki and George R.R. Martin." },
        { id: 502, title: "God of War Ragnarök", studio: "Santa Monica", img: "https://images.pexels.com/photos/163036/mario-luigi-figures-funny-163036.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Adventure", rating: 4.9, desc: "Kratos and Atreus embark on a mythic journey for answers before Ragnarök arrives." },
        { id: 503, title: "Spider-Man 2", studio: "Insomniac Games", img: "https://images.pexels.com/photos/2521290/pexels-photo-2521290.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Action", rating: 4.8, desc: "Swing through Marvel's New York as both Peter Parker and Miles Morales." },
        { id: 504, title: "GTA V", studio: "Rockstar Games", img: "https://images.pexels.com/photos/775091/pexels-photo-775091.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Action", rating: 4.7, desc: "A street hustler, a retired bank robber, and a terrifying psychopath find themselves entangled." }
      ]
    },
    {
      id: 'sports',
      title: "Sports & Racing",
      items: [
        { id: 505, title: "EA Sports FC 24", studio: "EA Sports", img: "https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Sports", rating: 4.5, desc: "Experience the next chapter in the future of football with HyperMotionV." },
        { id: 506, title: "Forza Horizon 5", studio: "Playground Games", img: "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Racing", rating: 4.9, desc: "Lead breathtaking expeditions across the vibrant and ever-evolving open world landscapes of Mexico." },
        { id: 507, title: "NBA 2K24", studio: "2K Games", img: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Sports", rating: 4.3, desc: "Celebrate the past, present, and future of hoops culture in NBA 2K24." },
        { id: 508, title: "Gran Turismo 7", studio: "Polyphony Digital", img: "https://images.pexels.com/photos/337909/pexels-photo-337909.jpeg?auto=compress&cs=tinysrgb&w=800", category: "Racing", rating: 4.8, desc: "The Real Driving Simulator brings together the best features of the series history." }
      ]
    },
    {
      id: 'rpg',
      title: "RPG & Strategy",
      items: [
        { id: 509, title: "Baldur's Gate 3", studio: "Larian Studios", img: "https://images.pexels.com/photos/392079/pexels-photo-392079.jpeg?auto=compress&cs=tinysrgb&w=800", category: "RPG", rating: 5, desc: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal." },
        { id: 510, title: "The Witcher 3", studio: "CD Projekt Red", img: "https://images.pexels.com/photos/21067/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800", category: "RPG", rating: 4.9, desc: "Become a professional monster slayer and embark on an adventure of epic proportions." },
        { id: 511, title: "Cyberpunk 2077", studio: "CD Projekt Red", img: "https://images.pexels.com/photos/735911/pexels-photo-735911.jpeg?auto=compress&cs=tinysrgb&w=800", category: "RPG", rating: 4.6, desc: "An open-world, action-adventure story set in Night City, a megalopolis obsessed with power." },
        { id: 512, title: "Starfield", studio: "Bethesda", img: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800", category: "RPG", rating: 4.4, desc: "The first new universe in 25 years from Bethesda Game Studios, creators of Skyrim." }
      ]
    }
  ];

  useEffect(() => {
    localStorage.setItem('games_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('games_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  };

  const filteredItems = isSearching 
    ? categories.flatMap(c => c.items).filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800";
  };

  const renderGameCard = (game: Game) => (
    <div key={game.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={game.img} 
          alt={game.title} 
          onError={handleImageError}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
            {game.category}
          </span>
        </div>
        <button 
          onClick={() => toggleFavorite(game.id)}
          className="absolute top-3 right-3 text-xl z-20"
        >
          <i className={`fa-solid fa-heart ${favorites.includes(game.id) ? 'text-red-500' : 'text-white/70 hover:text-red-400'}`}></i>
        </button>
      </div>
      <div className="p-5 flex flex-col flex-grow text-center">
        <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1">{game.title}</h3>
        <p className="text-gray-400 text-xs mb-3 font-medium uppercase tracking-widest">{game.studio}</p>
        <div className="flex justify-center space-x-1 text-sm mb-4">
          {[1, 2, 3, 4, 5].map(star => (
            <i key={star} className={`fa-solid fa-star ${star <= (ratings[game.id] || Math.round(game.rating)) ? 'text-yellow-400' : 'text-gray-200'}`} onClick={() => setRatings({...ratings, [game.id]: star})}></i>
          ))}
        </div>
        <Link 
          to={`/details/game/${game.id}`}
          state={{ item: game }}
          className="mt-auto bg-purple-50 text-purple-700 px-6 py-2 rounded-xl hover:bg-purple-600 hover:text-white transition-all font-bold text-sm"
        >
          Game Details
        </Link>
      </div>
    </div>
  );

  return (
    <div className="games-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-800 mb-4 tracking-tight uppercase">Gaming Zone</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Discover the latest blockbusters and timeless classics in the world of gaming.</p>
        </div>

        <div className="max-w-xl mx-auto mb-16">
          <form onSubmit={(e) => e.preventDefault()} className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearching(e.target.value !== '');
              }}
              placeholder="Search for your favorite games..."
              className="w-full px-6 py-4 border-0 rounded-2xl shadow-xl focus:ring-2 focus:ring-purple-500"
            />
            <i className="fa-solid fa-magnifying-glass absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </form>
        </div>

        {isSearching ? (
          <div>
            <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-purple-600 pl-4 uppercase">Search Results</h2>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredItems.map(renderGameCard)}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400 italic">No games found matching "{searchQuery}"</div>
            )}
          </div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="mb-20">
              <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-purple-600 pl-4 uppercase tracking-tight">{category.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {category.items.map(renderGameCard)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Games;