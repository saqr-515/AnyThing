import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

const ItemDetails: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { type } = useParams();
  const item = location.state?.item;

  if (!item) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Item not found</h2>
        <button 
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="item-details-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <button 
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center text-blue-600 hover:text-blue-800 transition-colors font-medium"
        >
          <i className="fa-solid fa-arrow-left mr-2"></i> Back to List
        </button>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 h-96 md:h-auto relative">
              <img 
                src={item.fullImgPath || `/images/${item.img}`} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:w-1/2 flex flex-col justify-center">
              <div className="uppercase tracking-wide text-sm text-blue-600 font-bold mb-2">
                {type} Details
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{item.title}</h1>
              
              <div className="space-y-3 mb-6 text-gray-600">
                {item.author && <p><span className="font-bold text-gray-800">Author:</span> {item.author}</p>}
                {item.instructor && <p><span className="font-bold text-gray-800">Instructor:</span> {item.instructor}</p>}
                {item.studio && <p><span className="font-bold text-gray-800">Studio:</span> {item.studio}</p>}
                {item.scholar && <p><span className="font-bold text-gray-800">Scholar:</span> {item.scholar}</p>}
                {item.developer && <p><span className="font-bold text-gray-800">Developer:</span> {item.developer}</p>}
                {item.source && <p><span className="font-bold text-gray-800">Source:</span> {item.source}</p>}
                {item.genre && <p><span className="font-bold text-gray-800">Genre:</span> {item.genre}</p>}
                {item.category && <p><span className="font-bold text-gray-800">Category:</span> {item.category}</p>}
              </div>

              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {item.desc || "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}
              </p>

              <div className="flex space-x-4">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-bold shadow-lg shadow-blue-600/30">
                  Start Now
                </button>
                <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors font-bold">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;