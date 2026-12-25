import React, { useMemo, useState } from 'react';
import { CategoryId, categoryById, resourcesByCategory } from '../data/resources';
import ResourceCard from '../components/ResourceCard';
import { useFavorites } from '../hooks/useFavorites';

interface Props {
  categoryId: CategoryId;
}

const ResourceSection: React.FC<Props> = ({ categoryId }) => {
  const category = categoryById(categoryId);
  const items = resourcesByCategory(categoryId);
  const { toggle, isFavorite } = useFavorites();
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('All');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const tags = useMemo(
    () => ['All', ...Array.from(new Set(items.flatMap((i) => i.tags))).sort()],
    [items]
  );

  const visible = items.filter((item) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.provider.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q));
    const matchesTag = tag === 'All' || item.tags.includes(tag);
    const matchesFavorite = !favoritesOnly || isFavorite(item.id);
    return matchesQuery && matchesTag && matchesFavorite;
  });

  return (
    <main className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-3 text-gray-800">
          <i className={`fa-solid ${category.icon} text-blue-600 mr-2`} aria-hidden="true"></i>
          {category.title}
        </h1>
        <p className="text-center text-gray-500 mb-2">{category.description}</p>
        <p className="text-center text-sm text-gray-400 mb-8">
          {items.length} curated resources · every link goes to the official site
        </p>

        <div className="flex flex-col md:flex-row gap-3 justify-center items-center mb-8">
          <label className="sr-only" htmlFor="resource-search">Search resources</label>
          <input
            id="resource-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, provider or topic…"
            className="w-full md:w-80 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
          />
          <label className="sr-only" htmlFor="resource-tag">Filter by tag</label>
          <select
            id="resource-tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-full bg-white"
          >
            {tags.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <button
            type="button"
            aria-pressed={favoritesOnly}
            onClick={() => setFavoritesOnly((v) => !v)}
            className={`px-4 py-2 rounded-full border ${favoritesOnly ? 'bg-red-500 text-white border-red-500' : 'bg-white text-gray-600 border-gray-300'}`}
          >
            <i className="fa-solid fa-heart mr-1" aria-hidden="true"></i> Favorites
          </button>
        </div>

        {visible.length === 0 ? (
          <p className="text-center text-gray-500 text-lg py-10">
            No resources match your search yet. Try a different word or clear the filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((item) => (
              <ResourceCard key={item.id} resource={item} favorite={isFavorite(item.id)} onToggleFavorite={toggle} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default ResourceSection;
