import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// TMDB API Details
const API_KEY = 'b913f56d760f1c1296cc81f0e0a8f25d'; 
const API_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

interface MediaItem {
  id: number;
  title?: string; // Movies
  name?: string;  // TV Shows
  poster_path: string;
  vote_average: number;
  overview: string;
  media_type?: string;
}

interface MediaCategory {
  id: string;
  title: string;
  endpoint: string;
  items: MediaItem[];
  page: number;
  hasMore: boolean;
}

const Movies: React.FC = () => {
  const [categories, setCategories] = useState<MediaCategory[]>([
    { id: 'popular_movies', title: "Popular Movies", endpoint: '/movie/popular', items: [], page: 1, hasMore: true },
    { id: 'popular_tv', title: "Popular Series", endpoint: '/tv/popular', items: [], page: 1, hasMore: true },
    { id: 'top_rated_movies', title: "Top Rated Movies", endpoint: '/movie/top_rated', items: [], page: 1, hasMore: true },
    { id: 'trending', title: "Trending Today", endpoint: '/trending/all/day', items: [], page: 1, hasMore: true },
  ]);

  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('movie_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('movie_ratings') || '{}'));
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MediaItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchPage, setSearchPage] = useState(1);
  const [searchHasMore, setSearchHasMore] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchMedia = async (endpoint: string, page: number = 1, query: string = '') => {
    try {
      let url = `${API_BASE_URL}${endpoint}?api_key=${API_KEY}&language=en-US&page=${page}`;
      if (query) {
        url = `${API_BASE_URL}/search/multi?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=${page}`;
      }
      const response = await fetch(url);
      const data = await response.json();
      return { 
        results: data.results || [], 
        total_pages: data.total_pages || 1 
      };
    } catch (error) {
      console.error("Error fetching media:", error);
      return { results: [], total_pages: 1 };
    }
  };

  useEffect(() => {
    const initialLoad = async () => {
      setLoading(true);
      const updatedCategories = await Promise.all(categories.map(async (category) => {
        const data = await fetchMedia(category.endpoint, 1);
        return {
          ...category,
          items: data.results.slice(0, 4), // عرض 4 في البداية مثل المكتبة
          hasMore: data.results.length > 0,
          page: 1,
        };
      }));
      setCategories(updatedCategories);
      setLoading(false);
    };

    initialLoad();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem('movie_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('movie_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  };

  const loadMoreMedia = async (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return;

    const nextPage = category.page + 1;
    const data = await fetchMedia(category.endpoint, nextPage);

    setCategories(prev => prev.map(cat => 
      cat.id === categoryId 
        ? { ...cat, items: [...cat.items, ...data.results.slice(0, 4)], page: nextPage, hasMore: nextPage < data.total_pages }
        : cat
    ));
  };
  
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setSearchLoading(true);
    setSearchResults([]);
    setSearchPage(1);
    
    const data = await fetchMedia('', 1, searchQuery);
    setSearchResults(data.results);
    setSearchHasMore(1 < data.total_pages);
    setSearchLoading(false);
  };

  const loadMoreSearchResults = async () => {
    if (!searchHasMore) return;
    const nextPage = searchPage + 1;
    const data = await fetchMedia('', nextPage, searchQuery);
    setSearchResults(prev => [...prev, ...data.results]);
    setSearchPage(nextPage);
    setSearchHasMore(nextPage < data.total_pages);
  };

  const clearSearch = () => {
    setIsSearching(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const renderMediaCard = (item: MediaItem) => {
    const title = item.title || item.name || "Untitled";
    const type = item.title ? 'movie' : 'tv';
    
    return (
      <div key={item.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group">
        <i 
          className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(item.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
          onClick={() => toggleFavorite(item.id)}
        ></i>
        <div className="overflow-hidden rounded-lg mb-4 h-64 w-full">
          <img 
            src={item.poster_path ? `${IMAGE_BASE_URL}${item.poster_path}` : "https://placehold.co/400x600?text=No+Poster"} 
            alt={title} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" 
          />
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1" title={title}>{title}</h3>
        <div className="flex justify-center space-x-1 text-sm mb-3">
          {[1, 2, 3, 4, 5].map(star => (
            <i 
              key={star} 
              className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[item.id] || Math.round(item.vote_average / 2)) ? 'text-yellow-400' : 'text-gray-300'}`} 
              onClick={() => setRatings({...ratings, [item.id]: star})}
            ></i>
          ))}
        </div>
        <p className="text-gray-500 text-sm mb-4 capitalize">{type === 'movie' ? 'Movie' : 'Series'} • Rating: {item.vote_average.toFixed(1)}</p>
        <Link 
          to={`/details/${type}/${item.id}`}
          state={{ item: { ...item, title: title, img: item.poster_path ? `${IMAGE_BASE_URL}${item.poster_path}` : "https://placehold.co/400x600?text=No+Poster" } }}
          className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          Read More
        </Link>
      </div>
    );
  };

  return (
    <div className="movies-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Movies & Series</h1>

        <div className="max-w-xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for movies or series..."
              className="w-full px-6 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
            />
            <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white w-10 h-10 rounded-full hover:bg-blue-700 transition-colors flex items-center justify-center">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>
        </div>

        {isSearching ? (
          <div className="mb-16">
            <div className="flex justify-between items-center mb-6 px-4">
              <h2 className="text-2xl font-bold border-l-4 border-blue-600 pl-4 text-gray-800">Search Results</h2>
              <button onClick={clearSearch} className="text-red-500 hover:text-red-700 font-medium">
                <i className="fa-solid fa-times mr-2"></i> Clear Search
              </button>
            </div>
            {searchLoading ? (
              <div className="text-center py-8 text-gray-600">Searching...</div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {searchResults.filter(item => item.poster_path).map(renderMediaCard)}
                </div>
                {searchResults.length === 0 && <div className="text-center text-gray-500 py-8">No results found.</div>}
                {searchHasMore && searchResults.length > 0 && (
                  <div className="text-center mt-8">
                    <button onClick={loadMoreSearchResults} className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium shadow-md">
                      Load More Results
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ) : loading ? (
          <div className="text-center text-xl text-gray-600 py-20">Loading Movies & Series...</div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="mb-16">
              <h2 className="text-2xl font-bold mb-6 pl-4 border-l-4 border-blue-600 text-gray-800">{category.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {category.items.map(renderMediaCard)}
              </div>
              {category.hasMore && (
                <div className="text-center mt-8">
                  <button onClick={() => loadMoreMedia(category.id)} className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium shadow-md">
                    Load More
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Movies;