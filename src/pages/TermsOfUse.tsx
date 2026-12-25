import React from 'react';

const TermsOfUse: React.FC = () => (
  <main className="py-12 bg-gray-50 min-h-screen">
    <div className="container mx-auto px-4 max-w-3xl">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Terms of Use</h1>
      <div className="bg-white rounded-xl shadow-md p-8 space-y-4 text-gray-600 leading-relaxed">
        <p><strong>Last updated:</strong> December 2026</p>
        <p>
          SAQR World is a curated directory of links to third-party resources, provided for
          education and personal use. All linked content, names and trademarks belong to
          their respective owners.
        </p>
        <p>
          We check links when adding them, but we cannot guarantee that external sites stay
          available, free, or unchanged. Always review the terms of the site you visit,
          especially before downloading software or creating an account there.
        </p>
        <p>
          The directory is provided “as is”, without warranties of any kind. SAQR is not
          responsible for losses resulting from using third-party sites linked from here.
        </p>
        <p>
          If you own a linked resource and want it corrected or removed, contact us through
          the contact page and we will act promptly.
        </p>
      </div>
    </div>
  </main>
);

export default TermsOfUse;
