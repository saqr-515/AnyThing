import React, { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

const ItemDetails: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { type, id } = useParams<{ type: string; id: string }>();
  const item = location.state?.item;

  // للتأكد من صعود الصفحة للأعلى عند الدخول
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!item) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <i className="fa-solid fa-circle-exclamation fa-4x text-gray-300 mb-6"></i>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Item Details Not Found</h2>
        <p className="text-gray-500 mb-8">The item you are looking for might have been moved or deleted.</p>
        <button 
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-all shadow-lg font-bold"
        >
          Go Back
        </button>
      </div>
    );
  }

  const title = item.title || item.name || "Untitled";
  const image = item.fullImgPath || item.img || (item.poster_path ? `https://image.tmdb.org/t/p/original${item.poster_path}` : "https://placehold.co/800x1200?text=No+Image");
  const description = item.overview || item.desc || "No detailed description available for this item at the moment.";

  return (
    <div className="item-details-page min-h-screen bg-gray-50 pb-20">
      {/* Hero Header with Background Blur */}
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50"></div>
        
        <div className="container mx-auto px-4 h-full flex items-end relative z-10 pb-8">
           <button 
            onClick={() => navigate(-1)}
            className="absolute top-8 left-4 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition-all text-blue-600"
          >
            <i className="fa-solid fa-arrow-left text-xl"></i>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-32 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-white">
          <div className="md:flex">
            {/* Poster / Image Section */}
            <div className="md:w-1/3 p-4">
              <div className="rounded-2xl overflow-hidden shadow-xl aspect-[2/3] sticky top-8">
                <img src={image} alt={title} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Content Section */}
            <div className="md:w-2/3 p-8 md:p-12">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
                  {type}
                </span>
                {item.category && (
                  <span className="px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                {title}
              </h1>

              {/* Dynamic Metadata based on type */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-10 pb-10 border-b border-gray-100">
                {item.vote_average !== undefined && (
                   <div>
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Rating</p>
                    <p className="text-xl font-bold text-yellow-500">
                      <i className="fa-solid fa-star mr-1"></i> {item.vote_average.toFixed(1)} <span className="text-sm text-gray-400">/ 10</span>
                    </p>
                  </div>
                )}
                {item.author && (
                   <div>
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Author</p>
                    <p className="text-lg font-bold text-gray-800">{item.author}</p>
                  </div>
                )}
                {item.instructor && (
                   <div>
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Instructor</p>
                    <p className="text-lg font-bold text-gray-800">{item.instructor}</p>
                  </div>
                )}
                {item.studio && (
                   <div>
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Studio</p>
                    <p className="text-lg font-bold text-gray-800">{item.studio}</p>
                  </div>
                )}
                {item.scholar && (
                   <div>
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Scholar</p>
                    <p className="text-lg font-bold text-gray-800">{item.scholar}</p>
                  </div>
                )}
                {item.students && (
                   <div>
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Students</p>
                    <p className="text-lg font-bold text-gray-800">{item.students.toLocaleString()}</p>
                  </div>
                )}
              </div>

              <div className="mb-10">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <i className="fa-solid fa-align-left mr-2 text-blue-600"></i> Description
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <button className="flex-1 bg-blue-600 text-white px-8 py-4 rounded-2xl hover:bg-blue-700 transition-all font-bold shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2">
                  <i className={`fa-solid ${type === 'movie' ? 'fa-play' : type === 'book' ? 'fa-download' : 'fa-arrow-right'}`}></i>
                  {type === 'movie' ? 'Watch Trailer' : type === 'book' ? 'Download PDF' : type === 'course' ? 'Enroll Now' : 'Get Started'}
                </button>
                <button className="bg-gray-100 text-gray-700 px-6 py-4 rounded-2xl hover:bg-gray-200 transition-all font-bold flex items-center justify-center">
                  <i className="fa-solid fa-share-nodes"></i>
                </button>
                <button className="bg-red-50 text-red-500 px-6 py-4 rounded-2xl hover:bg-red-100 transition-all font-bold flex items-center justify-center">
                  <i className="fa-solid fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recommended / Similar Section Placeholder */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 border-l-4 border-blue-600 pl-4">Similar Recommendations</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 opacity-50 grayscale pointer-events-none">
            {[1,2,3,4].map(i => (
              <div key={i} className="bg-white p-4 rounded-2xl shadow-sm">
                <div className="bg-gray-200 h-40 rounded-xl mb-4"></div>
                <div className="bg-gray-200 h-4 w-3/4 rounded mb-2"></div>
                <div className="bg-gray-200 h-4 w-1/2 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;