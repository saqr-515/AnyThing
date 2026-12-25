import React from 'react';
import { Link } from 'react-router-dom';
import { categories, resources } from '../data/resources';

const AboutUs: React.FC = () => (
  <main className="py-12 bg-gray-50 min-h-screen">
    <div className="container mx-auto px-4 max-w-3xl">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">About SAQR World</h1>
      <div className="bg-white rounded-xl shadow-md p-8 space-y-4 text-gray-600 leading-relaxed">
        <p>
          SAQR World is a personal project by <strong>Mohammed (SAQR)</strong>, a Computer
          Systems Engineering student and full-stack developer from Gaza, Palestine.
        </p>
        <p>
          The idea is simple: instead of thousands of random links, keep a small library of
          resources that are actually useful — {resources.length} curated items across{' '}
          {categories.length} focused sections: education, books, AI tools and developer
          downloads. Every card links to the official site of its provider.
        </p>
        <p>
          The site is built with React and TypeScript. Your favorites are saved only in your
          own browser; there are no accounts and no tracking of what you read.
        </p>
        <p>
          Found a broken link or want to suggest a resource?{' '}
          <Link to="/contact-us" className="text-blue-600 font-semibold">Contact us</Link>.
        </p>
      </div>
    </div>
  </main>
);

export default AboutUs;
