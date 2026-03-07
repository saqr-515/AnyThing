import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="privacy-page min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl">
          <h1 className="text-4xl font-black text-gray-800 mb-8 border-b pb-6">Privacy Policy</h1>
          
          <div className="space-y-8 text-gray-600 leading-loose">
            <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">1. Introduction</h3>
              <p>Welcome to SAQR World. We value your privacy and are committed to protecting your personal data. This policy explains how we handle your information when you use our platform.</p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">2. Data We Collect</h3>
              <p>We may collect basic information such as your name, email address, and browsing preferences to provide a personalized experience. We also use cookies to improve our services.</p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">3. How We Use Your Data</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>To personalize your content and recommendations.</li>
                <li>To improve our website functionality and user interface.</li>
                <li>To communicate with you regarding updates or support.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">4. Security</h3>
              <p>We implement industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure.</p>
            </section>

            <section className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-600">
              <p className="text-blue-800 font-medium italic">"Your trust is our priority. We never sell your personal data to third parties."</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;