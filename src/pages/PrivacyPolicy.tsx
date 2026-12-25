import React from 'react';

const PrivacyPolicy: React.FC = () => (
  <main className="py-12 bg-gray-50 min-h-screen">
    <div className="container mx-auto px-4 max-w-3xl">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Privacy Policy</h1>
      <div className="bg-white rounded-xl shadow-md p-8 space-y-4 text-gray-600 leading-relaxed">
        <p><strong>Last updated:</strong> December 2026</p>
        <p>
          SAQR World is a static website. It has no user accounts, no sign-up forms and no
          database, and it does not collect personal information.
        </p>
        <p>
          <strong>Favorites:</strong> when you tap the heart on a resource, that choice is
          stored in your browser’s local storage on your own device only. It is never sent
          to us, and clearing your browser data removes it.
        </p>
        <p>
          <strong>External links:</strong> resource cards link to official third-party sites
          (for example MDN, OpenAI or Microsoft). Once you leave SAQR World, the privacy
          policy of that site applies.
        </p>
        <p>
          <strong>Hosting:</strong> the site is hosted on Netlify, which may keep standard
          server logs (such as IP address and browser type) for security and reliability.
        </p>
        <p>
          Questions about privacy can be sent through the contact page.
        </p>
      </div>
    </div>
  </main>
);

export default PrivacyPolicy;
