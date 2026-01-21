import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Book {
  id: string;
  title: string;
  author: string;
  img: string;
  link: string;
  desc: string;
}

interface BookCategory {
  id: number;
  title: string;
  query: string;
  books: Book[];
  nextStartIndex: number;
  hasMore: boolean;
}

const Books: React.FC = () => {
  // تعريف الأقسام مع كلمات البحث الخاصة بكل قسم
  const [categories, setCategories] = useState<BookCategory[]>([
    { id: 1, title: "Arabic Books", query: "lang:ar", books: [], nextStartIndex: 0, hasMore: true },
    { id: 2, title: "Programming & Tech", query: "programming", books: [], nextStartIndex: 0, hasMore: true },
    { id: 3, title: "Novels & Fiction", query: "subject:fiction", books: [], nextStartIndex: 0, hasMore: true }
  ]);

  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>(JSON.parse(localStorage.getItem('favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<string, number>>(JSON.parse(localStorage.getItem('ratings') || '{}'));
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchNextStartIndex, setSearchNextStartIndex] = useState(0);
  const [searchHasMore, setSearchHasMore] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const updatedCategories = await Promise.all(categories.map(async (category) => {
          try {
            // جلب البيانات من Google Books API
            const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${category.query}&maxResults=4&startIndex=0&printType=books`);
            if (!response.ok) return category; // في حال فشل الطلب، نرجع القسم كما هو (فارغ)
            const data = await response.json();
            
            const books: Book[] = data.items ? data.items.map((item: any) => ({
              id: item.id,
              title: item.volumeInfo.title,
              author: item.volumeInfo.authors ? item.volumeInfo.authors[0] : "Unknown Author",
              // استخدام صورة بديلة في حال عدم توفر صورة للكتاب
              img: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || "https://placehold.co/400x600?text=No+Cover",
              link: item.volumeInfo.previewLink,
              desc: item.volumeInfo.description || "No description available."
            })) : [];

            const hasMore = books.length === 4;

            return { ...category, books, nextStartIndex: 4, hasMore };
          } catch (error) {
            console.error(`Error fetching category ${category.title}:`, error);
            return category; // نرجع القسم فارغاً في حال حدوث خطأ
          }
        }));

        setCategories(updatedCategories);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: string) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const loadMoreBooks = async (categoryId: number) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return;

    try {
      const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${category.query}&maxResults=4&startIndex=${category.nextStartIndex}&printType=books`);
      const data = await response.json();
      
      const newBooks: Book[] = data.items ? data.items.map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title,
        author: item.volumeInfo.authors ? item.volumeInfo.authors[0] : "Unknown Author",
        img: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || "https://placehold.co/400x600?text=No+Cover",
        link: item.volumeInfo.previewLink,
        desc: item.volumeInfo.description || "No description available."
      })) : [];

      const hasMore = newBooks.length === 4;

      setCategories(prev => prev.map(cat => 
        cat.id === categoryId 
          ? { ...cat, books: [...cat.books, ...newBooks], nextStartIndex: cat.nextStartIndex + 4, hasMore }
          : cat
      ));
    } catch (error) {
      console.error("Error loading more books:", error);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setSearchLoading(true);
    setSearchResults([]);
    setSearchNextStartIndex(0);

    try {
      const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${searchQuery}&maxResults=4&startIndex=0&printType=books`);
      const data = await response.json();

      const books: Book[] = data.items ? data.items.map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title,
        author: item.volumeInfo.authors ? item.volumeInfo.authors[0] : "Unknown Author",
        img: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || "https://placehold.co/400x600?text=No+Cover",
        link: item.volumeInfo.previewLink,
        desc: item.volumeInfo.description || "No description available."
      })) : [];

      setSearchResults(books);
      setSearchNextStartIndex(4);
      setSearchHasMore(books.length === 4);
    } catch (error) {
      console.error("Error searching books:", error);
    } finally {
      setSearchLoading(false);
    }
  };

  const loadMoreSearchResults = async () => {
    try {
      const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${searchQuery}&maxResults=4&startIndex=${searchNextStartIndex}&printType=books`);
      const data = await response.json();
      
      const newBooks: Book[] = data.items ? data.items.map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title,
        author: item.volumeInfo.authors ? item.volumeInfo.authors[0] : "Unknown Author",
        img: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || "https://placehold.co/400x600?text=No+Cover",
        link: item.volumeInfo.previewLink,
        desc: item.volumeInfo.description || "No description available."
      })) : [];

      const hasMore = newBooks.length === 4;
      setSearchResults(prev => [...prev, ...newBooks]);
      setSearchNextStartIndex(prev => prev + 4);
      setSearchHasMore(hasMore);
    } catch (error) {
      console.error("Error loading more search results:", error);
    }
  };

  const clearSearch = () => {
    setIsSearching(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  return (
    <div className="books-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Books Library</h1>
        
        <div className="max-w-xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for a book..."
              className="w-full px-6 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
            />
            <button 
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white w-10 h-10 rounded-full hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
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
                  {searchResults.map((book) => (
                    <div key={book.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group">
                      <i 
                        className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(book.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
                        onClick={() => toggleFavorite(book.id)}
                      ></i>
                      <div className="overflow-hidden rounded-lg mb-4 h-64 w-full">
                        <img src={book.img} alt={book.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1" title={book.title}>{book.title}</h3>
                      <div className="flex justify-center space-x-1 text-sm mb-3">
                        {[1, 2, 3, 4, 5].map(star => (
                          <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[book.id] || 0) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [book.id]: star})}></i>
                        ))}
                      </div>
                      <p className="text-gray-500 text-sm mb-4">By: {book.author}</p>
                      <Link 
                        to={`/details/book/${book.id}`}
                        state={{ item: { ...book, fullImgPath: book.img } }}
                        className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        Read More
                      </Link>
                    </div>
                  ))}
                </div>
                {searchResults.length === 0 && <div className="text-center text-gray-500 py-8">No results found.</div>}
                {searchHasMore && searchResults.length > 0 && (
                  <div className="text-center mt-8">
                    <button 
                      onClick={loadMoreSearchResults}
                      className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium shadow-md"
                    >
                      Load More Results
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ) : loading ? (
          <div className="text-center text-xl text-gray-600">Loading Books...</div>
        ) : (
          categories.map((category) => (
          <div key={category.id} className="mb-16">
            <h2 className="text-2xl font-bold mb-6 pl-4 border-l-4 border-blue-600 text-gray-800">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.books.map((book) => (
                <div key={book.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group">
                  <i 
                    className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(book.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
                    onClick={() => toggleFavorite(book.id)}
                  ></i>
                  <div className="overflow-hidden rounded-lg mb-4 h-64 w-full">
                    <img src={book.img} alt={book.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1" title={book.title}>{book.title}</h3>
                  <div className="flex justify-center space-x-1 text-sm mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[book.id] || 0) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [book.id]: star})}></i>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mb-4">By: {book.author}</p>
                  <Link 
                    to={`/details/book/${book.id}`}
                    state={{ item: { ...book, fullImgPath: book.img } }}
                    className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    Read More
                  </Link>
                </div>
              ))}
            </div>
            {category.hasMore && (
              <div className="text-center mt-8">
                <button 
                  onClick={() => loadMoreBooks(category.id)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium shadow-md"
                >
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

export default Books;