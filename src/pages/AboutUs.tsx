import React from 'react';

const AboutUs: React.FC = () => {
  const stats = [
    { label: "Active Users", value: "10K+", icon: "fa-users" },
    { label: "Total Resources", value: "5K+", icon: "fa-book" },
    { label: "Countries", value: "20+", icon: "fa-globe" },
    { label: "AI Tools", value: "100+", icon: "fa-robot" },
  ];

  return (
    <div className="about-us-page min-h-screen bg-gray-50">
      {/* Hero Header */}
      <div className="bg-blue-600 py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-black mb-6 uppercase tracking-tighter">About SAQR World</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">
            Your comprehensive digital sanctuary for knowledge, entertainment, and modern technology.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl text-center transform hover:-translate-y-2 transition-all">
              <i className={`fa-solid ${stat.icon} text-3xl text-blue-600 mb-4`}></i>
              <h2 className="text-3xl font-black text-gray-800 mb-1">{stat.value}</h2>
              <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-white p-10 rounded-3xl shadow-md border-t-4 border-blue-600">
            <h3 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-3">
              <i className="fa-solid fa-eye text-blue-600"></i> Our Vision
            </h3>
            <p className="text-gray-600 leading-loose text-lg">
              To become the world's most trusted digital platform that bridges the gap between traditional sciences and modern technology, creating a balanced learning ecosystem for the next generation.
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-md border-t-4 border-emerald-600">
            <h3 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-3">
              <i className="fa-solid fa-rocket text-emerald-600"></i> Our Mission
            </h3>
            <p className="text-gray-600 leading-loose text-lg">
              Empowering users by providing curated, verified, and accessible resources in education, literature, religion, and AI tools, while maintaining the highest standards of digital safety and user experience.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-gray-800 mb-12 uppercase">The Minds Behind SAQR World</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { name: "Ahmed Saqr", role: "CEO & Founder", img: "https://i.pravatar.cc/150?u=ahmed" },
              { name: "Sarah J. Khaled", role: "Lead Designer", img: "https://i.pravatar.cc/150?u=sarah" },
              { name: "Omar Mohammed", role: "Technical Director", img: "https://i.pravatar.cc/150?u=omar" }
            ].map((member, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 ring-4 ring-gray-50 group-hover:ring-blue-100 transition-all">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xl font-black text-gray-800 mb-1">{member.name}</h4>
                <p className="text-blue-600 font-bold text-sm mb-4">{member.role}</p>
                <div className="flex justify-center gap-4 text-gray-400">
                  <i className="fa-brands fa-linkedin hover:text-blue-600 cursor-pointer"></i>
                  <i className="fa-brands fa-twitter hover:text-blue-400 cursor-pointer"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;