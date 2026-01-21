import React, { useState, useEffect } from 'react';

interface AiTool {
  id: number;
  title: string;
  developer: string;
  img: string;
  link: string;
}

interface AiCategory {
  id: number;
  title: string;
  tools: AiTool[];
}

const aiCategories: AiCategory[] = [
  {
    id: 1,
    title: "Text Generation",
    tools: [
      { id: 401, title: "ChatGPT", developer: "OpenAI", img: "course-03.jpg", link: "#" },
      { id: 402, title: "Claude", developer: "Anthropic", img: "course-02.jpg", link: "#" },
      { id: 403, title: "Gemini", developer: "Google", img: "course-01.jpg", link: "#" },
      { id: 404, title: "Jasper", developer: "Jasper AI", img: "course-04.jpg", link: "#" },
    ]
  },
  {
    id: 2,
    title: "Image Generation",
    tools: [
      { id: 405, title: "Midjourney", developer: "Midjourney Inc", img: "course-05.jpg", link: "#" },
      { id: 406, title: "DALL-E 3", developer: "OpenAI", img: "course-01.jpg", link: "#" },
      { id: 407, title: "Stable Diffusion", developer: "Stability AI", img: "course-02.jpg", link: "#" },
      { id: 408, title: "Leonardo AI", developer: "Leonardo", img: "course-03.jpg", link: "#" },
    ]
  }
];

const AiTools: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('ai_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('ai_ratings') || '{}'));

  useEffect(() => {
    localStorage.setItem('ai_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ai_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="ai-tools-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">AI Tools Directory</h1>
        {aiCategories.map((category) => (
          <div key={category.id} className="mb-16">
            <h2 className="text-2xl font-bold mb-6 pl-4 border-l-4 border-blue-600 text-gray-800">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.tools.map((tool) => (
                <div key={tool.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group">
                  <i 
                    className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(tool.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
                    onClick={() => toggleFavorite(tool.id)}
                  ></i>
                  <div className="overflow-hidden rounded-lg mb-4 h-48 w-full">
                    <img src={`/images/${tool.img}`} alt={tool.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1" title={tool.title}>{tool.title}</h3>
                  <div className="flex justify-center space-x-1 text-sm mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[tool.id] || 0) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [tool.id]: star})}></i>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mb-4">Dev: {tool.developer}</p>
                  <a href={tool.link} className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium">
                    Try Tool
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

export default AiTools;