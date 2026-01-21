import React from 'react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  icon: string;
}

const teamMembers: TeamMember[] = [
  { id: 1, name: "Ahmed Saqr", role: "Founder & Developer", icon: "fa-user-tie" },
  { id: 2, name: "Mohammed Ali", role: "Content Manager", icon: "fa-user-pen" },
  { id: 3, name: "Sarah Smith", role: "UI/UX Designer", icon: "fa-palette" },
  { id: 4, name: "Omar Khaled", role: "Marketing", icon: "fa-bullhorn" },
];

const AboutUs: React.FC = () => {
  return (
    <div className="about-us-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">About Us</h1>
        
        <div className="bg-white p-8 rounded-xl shadow-md mb-12">
          <p className="text-gray-600 text-lg leading-loose">
            Welcome to SAQR World, your comprehensive gateway to knowledge. We are dedicated to providing high-quality resources in Technology, Literature, Religious Sciences, and more. Our mission is to make learning accessible and engaging for everyone, everywhere.
          </p>
        </div>

        <h2 className="text-2xl font-bold mb-8 pl-4 border-l-4 border-blue-600 text-gray-800">Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white p-6 rounded-xl text-center shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-20 h-20 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-600">
                <i className={`fa-solid ${member.icon} text-3xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
              <p className="text-gray-500 font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;