import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface AiTool {
  id: number;
  title: string;
  developer: string;
  img: string;
  category: string;
  rating: number;
  desc: string;
}

interface AiCategory {
  id: string;
  title: string;
  items: AiTool[];
}

const AiTools: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('ai_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('ai_ratings') || '{}'));
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80";
  };

  const categories: AiCategory[] = [
    {
      id: 'text',
      title: "Text & Chat Bots",
      items: [
        { id: 401, title: "ChatGPT", developer: "OpenAI", img: "https://images.unsplash.com/photo-1678382154238-66ec96996634?auto=format&fit=crop&w=800&q=80", category: "Text", rating: 5, desc: "Interact with the most advanced conversational AI model for writing, planning, and learning." },
        { id: 402, title: "Claude AI", developer: "Anthropic", img: "https://images.unsplash.com/photo-1680706412341-ec3956795dca?auto=format&fit=crop&w=800&q=80", category: "Text", rating: 4.8, desc: "A next-generation AI assistant that is safe, accurate, and can handle complex long-form documents." },
        { id: 403, title: "Google Gemini", developer: "Google", img: "https://images.unsplash.com/photo-1707223533235-9239bb5bb120?auto=format&fit=crop&w=800&q=80", category: "Text", rating: 4.7, desc: "Google's multimodal AI that can understand text, images, video, and audio seamlessly." },
        { id: 404, title: "Jasper AI", developer: "Jasper", img: "https://images.unsplash.com/photo-1664575185263-d5ad10da5c29?auto=format&fit=crop&w=800&q=80", category: "Text", rating: 4.5, desc: "The ultimate AI platform for marketing teams to create high-quality content 10x faster." }
      ]
    },
    {
      id: 'image',
      title: "Image & Art Design",
      items: [
        { id: 405, title: "Midjourney", developer: "Midjourney", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80", category: "Image", rating: 4.9, desc: "Create stunning, photorealistic art and illustrations from simple text prompts." },
        { id: 406, title: "DALL-E 3", developer: "OpenAI", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&q=80", category: "Image", rating: 4.8, desc: "OpenAI's creative powerhouse that turns ideas into highly accurate visual representations." },
        { id: 407, title: "Leonardo AI", developer: "Leonardo", img: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80", category: "Image", rating: 4.6, desc: "A creative suite for production-quality assets for games, design, and art." },
        { id: 408, title: "Stable Diffusion", developer: "Stability AI", img: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&w=800&q=80", category: "Image", rating: 4.7, desc: "The open-source leader in AI imaging that offers full control over generation." }
      ]
    },
    {
      id: 'code',
      title: "Programming & Code AI",
      items: [
        { id: 409, title: "GitHub Copilot", developer: "Microsoft", img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=800&q=80", category: "Code", rating: 4.9, desc: "Your AI pair programmer that helps you write code faster and with less effort." },
        { id: 410, title: "Cursor", developer: "Anysphere", img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80", category: "Code", rating: 4.8, desc: "An AI-powered code editor built specifically to accelerate software engineering." },
        { id: 411, title: "Tabnine", developer: "Tabnine", img: "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&q=80", category: "Code", rating: 4.5, desc: "Enterprise-grade AI code completion that keeps your code private and secure." },
        { id: 412, title: "Amazon Q", developer: "AWS", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", category: "Code", rating: 4.4, desc: "Expert AI for AWS infrastructure, coding, and troubleshooting." }
      ]
    }
  ];

  useEffect(() => {
    localStorage.setItem('ai_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ai_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  };

  const filteredItems = isSearching 
    ? categories.flatMap(c => c.items).filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) setIsSearching(true);
  };

  const renderToolCard = (tool: AiTool) => (
    <div key={tool.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group border border-gray-100 flex flex-column items-center">
      <i 
        className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(tool.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
        onClick={() => toggleFavorite(tool.id)}
      ></i>
      <div className="overflow-hidden rounded-lg mb-4 h-48 w-full bg-gray-50">
        <img 
          src={tool.img} 
          alt={tool.title} 
          onError={handleImageError}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" 
        />
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-2">{tool.title}</h3>
      <div className="flex justify-center space-x-1 text-sm mb-3">
        {[1, 2, 3, 4, 5].map(star => (
          <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[tool.id] || Math.round(tool.rating)) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [tool.id]: star})}></i>
        ))}
      </div>
      <p className="text-gray-500 text-xs mb-4 uppercase font-bold tracking-wider">Dev: {tool.developer}</p>
      <Link 
        to={`/details/ai-tool/${tool.id}`}
        state={{ item: tool }}
        className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium w-full mt-auto"
      >
        View Details
      </Link>
    </div>
  );

  return (
    <div className="ai-tools-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-800 mb-4">AI Tools Directory</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Discover the world's most powerful AI tools with descriptive visual representation.</p>
        </div>

        <div className="max-w-xl mx-auto mb-16">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value === '') setIsSearching(false);
              }}
              placeholder="Search for an AI tool (e.g. Gemini)..."
              className="w-full px-6 py-4 border-0 rounded-2xl focus:ring-2 focus:ring-blue-500 shadow-xl"
            />
            <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>
        </div>

        {isSearching ? (
          <div>
            <div className="flex justify-between items-center mb-8 px-4">
              <h2 className="text-2xl font-bold border-l-4 border-blue-600 pl-4 text-gray-800">Search Results</h2>
              <button onClick={() => {setIsSearching(false); setSearchQuery('');}} className="text-red-500 font-medium">Clear Search</button>
            </div>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredItems.map(renderToolCard)}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-500">No tools found matching "{searchQuery}"</div>
            )}
          </div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="mb-20">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg">
                  <i className={`fa-solid ${category.id === 'text' ? 'fa-message' : category.id === 'image' ? 'fa-palette' : 'fa-code'}`}></i>
                </div>
                <h2 className="text-2xl font-black text-gray-800">{category.title}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {category.items.map(renderToolCard)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AiTools;