import React from 'react';

const TermsOfUse: React.FC = () => {
  return (
    <div className="terms-page min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl">
          <h1 className="text-4xl font-black text-gray-800 mb-8 border-b pb-6 text-center md:text-left">Terms of Use</h1>
          
          <div className="space-y-8 text-gray-600 leading-loose">
            <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">1. Acceptance of Terms</h3>
              <p>By accessing and using SAQR World, you accept and agree to be bound by the terms and provision of this agreement.</p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">2. Use License</h3>
              <p>Permission is granted to temporarily download one copy of the materials (information or software) on SAQR World's website for personal, non-commercial transitory viewing only.</p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">3. Disclaimer</h3>
              <p>The materials on SAQR World's website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability.</p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">4. Limitations</h3>
              <p>In no event shall SAQR World or its suppliers be liable for any damages arising out of the use or inability to use the materials on our platform.</p>
            </section>

            <div className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-600 mt-12">
              <p className="text-emerald-800 font-bold">Last Updated: May 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;