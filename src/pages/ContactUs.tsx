import React from 'react';

const ContactUs: React.FC = () => (
  <main className="py-12 bg-gray-50 min-h-screen">
    <div className="container mx-auto px-4 max-w-3xl">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Contact</h1>
      <div className="bg-white rounded-xl shadow-md p-8 space-y-4 text-gray-600 leading-relaxed">
        <p>
          The fastest way to reach SAQR is through GitHub, where this site’s code lives.
          Open an issue for a broken link, a wrong description, or a resource suggestion.
        </p>
        <ul className="space-y-3">
          <li>
            <i className="fa-brands fa-github text-blue-600 mr-2" aria-hidden="true"></i>
            <a href="https://github.com/saqr-515/AnyThing/issues" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold">
              Report an issue or suggest a resource
            </a>
          </li>
          <li>
            <i className="fa-brands fa-linkedin text-blue-600 mr-2" aria-hidden="true"></i>
            <a href="https://www.linkedin.com/in/mohammed-debes" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold">
              Mohammed Debes on LinkedIn
            </a>
          </li>
          <li>
            <i className="fa-brands fa-instagram text-blue-600 mr-2" aria-hidden="true"></i>
            <a href="https://www.instagram.com/saqr1eng/" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold">
              @saqr1eng on Instagram
            </a>
          </li>
        </ul>
        <p className="text-sm text-gray-400">Based in Gaza, Palestine. Replies may take a few days.</p>
      </div>
    </div>
  </main>
);

export default ContactUs;
