import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { categories, resources, resourcesByCategory } from '../data/resources';
import ResourceCard from '../components/ResourceCard';
import { useFavorites } from '../hooks/useFavorites';

interface HomeProps {
  searchTerm: string;
}

const Home: React.FC<HomeProps> = ({ searchTerm }) => {
  const { toggle, isFavorite } = useFavorites();
  const query = searchTerm.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!query) return [];
    return resources.filter(
      (r) =>
        r.title.toLowerCase().includes(query) ||
        r.provider.toLowerCase().includes(query) ||
        r.description.toLowerCase().includes(query) ||
        r.tags.some((t) => t.toLowerCase().includes(query))
    );
  }, [query]);

  const featured = resources.filter((r) => r.featured);
  const freeCount = resources.filter((r) => r.free).length;

  return (
    <main className="py-10 bg-gray-50 min-h-screen">
      <section className="container mx-auto px-4 mb-12">
        <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-8 md:p-12 text-center shadow-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">SAQR World</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            A small, honest library of trusted free resources for learning, reading,
            AI tools and developer downloads — curated by SAQR from Gaza.
          </p>
        </div>
      </section>

      {/* Real numbers, computed from the actual content on this site */}
      <section className="container mx-auto px-4 mb-12" aria-label="Site statistics">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-xl shadow-md">
            <i className="fa-solid fa-layer-group fa-2x text-blue-600 mb-4" aria-hidden="true"></i>
            <h2 className="text-4xl font-bold text-gray-800 mb-2">{resources.length}</h2>
            <p className="text-gray-500 font-medium">Curated resources</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md">
            <i className="fa-solid fa-folder-open fa-2x text-blue-600 mb-4" aria-hidden="true"></i>
            <h2 className="text-4xl font-bold text-gray-800 mb-2">{categories.length}</h2>
            <p className="text-gray-500 font-medium">Focused sections</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md">
            <i className="fa-solid fa-gift fa-2x text-blue-600 mb-4" aria-hidden="true"></i>
            <h2 className="text-4xl font-bold text-gray-800 mb-2">{freeCount}</h2>
            <p className="text-gray-500 font-medium">Free to start</p>
          </div>
        </div>
      </section>

      {query ? (
        <section className="container mx-auto px-4 mb-12" aria-label="Search results">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {searchResults.length} result{searchResults.length === 1 ? '' : 's'} for “{searchTerm}”
          </h2>
          {searchResults.length === 0 ? (
            <p className="text-gray-500">Nothing found. Try “Python”, “books” or “AI”.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((r) => (
                <ResourceCard key={r.id} resource={r} favorite={isFavorite(r.id)} onToggleFavorite={toggle} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="container mx-auto px-4 mb-12" aria-label="Sections">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Explore the sections</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={category.path}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow no-underline block"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    <i className={`fa-solid ${category.icon} text-blue-600 mr-2`} aria-hidden="true"></i>
                    {category.title}
                  </h3>
                  <p className="text-gray-500 mb-3">{category.description}</p>
                  <span className="text-sm font-semibold text-blue-600">
                    {resourcesByCategory(category.id).length} resources →
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="container mx-auto px-4" aria-label="Featured resources">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured picks</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((r) => (
                <ResourceCard key={r.id} resource={r} favorite={isFavorite(r.id)} onToggleFavorite={toggle} />
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
};

export default Home;
