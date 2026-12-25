import React from 'react';
import { Resource, categoryById } from '../data/resources';

interface Props {
  resource: Resource;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const ResourceCard: React.FC<Props> = ({ resource, favorite, onToggleFavorite }) => {
  const category = categoryById(resource.category);
  return (
    <article className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow relative flex flex-col">
      <button
        type="button"
        onClick={() => onToggleFavorite(resource.id)}
        aria-pressed={favorite}
        aria-label={favorite ? `Remove ${resource.title} from favorites` : `Save ${resource.title} to favorites`}
        className="absolute top-4 right-4 text-xl bg-transparent border-0 cursor-pointer"
      >
        <i className={`fa-solid fa-heart ${favorite ? 'text-red-500' : 'text-gray-300'}`} aria-hidden="true"></i>
      </button>
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 mb-2">
        <i className={`fa-solid ${category.icon} mr-1`} aria-hidden="true"></i>
        {category.title}
      </p>
      <h3 className="text-lg font-bold text-gray-800 mb-1 pr-6">{resource.title}</h3>
      <p className="text-sm text-gray-500 mb-3">{resource.provider}</p>
      <p className="text-sm text-gray-600 mb-4 flex-grow">{resource.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="text-xs bg-gray-100 text-gray-600 rounded-full px-2 py-1">{resource.level}</span>
        {resource.free && <span className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-1">Free</span>}
        {resource.tags.map((tag) => (
          <span key={tag} className="text-xs bg-blue-50 text-blue-700 rounded-full px-2 py-1">{tag}</span>
        ))}
      </div>
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-center px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium no-underline"
      >
        Open official site <i className="fa-solid fa-arrow-up-right-from-square ml-1" aria-hidden="true"></i>
      </a>
    </article>
  );
};

export default ResourceCard;
