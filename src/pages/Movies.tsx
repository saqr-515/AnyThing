import React, { useState, useEffect } from 'react';

interface Movie {
  id: number;
  title: string;
  genre: string;
  img: string;
  link: string;
}

interface MovieCategory {
  id: number;
  title: string;
  movies: Movie[];
}

const movieCategories: MovieCategory[] = [
  {
    id: 1,
    title: "Trending Movies",
    movies: [
      { id: 701, title: "Oppenheimer", genre: "Biography", img: "course-05.jpg", link: "#" },
      { id: 702, title: "Dune: Part Two", genre: "Sci-Fi", img: "course-04.jpg", link: "#" },
      { id: 703, title: "Barbie", genre: "Comedy", img: "course-03.jpg", link: "#" },
      { id: 704, title: "The Batman", genre: "Action", img: "course-02.jpg", link: "#" },
    ]
  },
  {
    id: 2,
    title: "Top Series",
    movies: [
      { id: 705, title: "Breaking Bad", genre: "Crime", img: "course-01.jpg", link: "#" },
      { id: 706, title: "Game of Thrones", genre: "Fantasy", img: "course-05.jpg", link: "#" },
      { id: 707, title: "Stranger Things", genre: "Horror", img: "course-04.jpg", link: "#" },
      { id: 708, title: "The Crown", genre: "Drama", img: "course-03.jpg", link: "#" },
    ]
  }
];

const Movies: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('movies_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('movies_ratings') || '{}'));

  useEffect(() => {
    localStorage.setItem('movies_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('movies_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="movies-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Movies & Series</h1>
        {movieCategories.map((category) => (
          <div key={category.id} className="mb-16">
            <h2 className="text-2xl font-bold mb-6 pl-4 border-l-4 border-blue-600 text-gray-800">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.movies.map((movie) => (
                <div key={movie.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group">
                  <i 
                    className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(movie.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
                    onClick={() => toggleFavorite(movie.id)}
                  ></i>
                  <div className="overflow-hidden rounded-lg mb-4 h-48 w-full">
                    <img src={`/images/${movie.img}`} alt={movie.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1" title={movie.title}>{movie.title}</h3>
                  <div className="flex justify-center space-x-1 text-sm mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[movie.id] || 0) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [movie.id]: star})}></i>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mb-4">Genre: {movie.genre}</p>
                  <a href={movie.link} className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium">
                    Watch Now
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

export default Movies;