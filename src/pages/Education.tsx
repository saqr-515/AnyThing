import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Course {
  id: number;
  title: string;
  instructor: string;
  img: string;
  link: string;
}

interface EducationCategory {
  id: number;
  title: string;
  courses: Course[];
}

const educationCategories: EducationCategory[] = [
  {
    id: 1,
    title: "Web Development",
    courses: [
      { id: 101, title: "Full Stack Web Dev", instructor: "John Doe", img: "course-01.jpg", link: "#" },
      { id: 102, title: "React JS Mastery", instructor: "Jane Smith", img: "course-02.jpg", link: "#" },
      { id: 103, title: "CSS & Tailwind", instructor: "Mike Johnson", img: "course-03.jpg", link: "#" },
      { id: 104, title: "Node.js Backend", instructor: "Sarah Connor", img: "course-04.jpg", link: "#" },
    ]
  },
  {
    id: 2,
    title: "Data Science",
    courses: [
      { id: 105, title: "Python for Data Science", instructor: "Alice Cooper", img: "course-05.jpg", link: "#" },
      { id: 106, title: "Machine Learning A-Z", instructor: "Bob Marley", img: "course-01.jpg", link: "#" },
      { id: 107, title: "Deep Learning", instructor: "Charlie Puth", img: "course-02.jpg", link: "#" },
      { id: 108, title: "Data Visualization", instructor: "David Guetta", img: "course-03.jpg", link: "#" },
    ]
  }
];

const Education: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('edu_favorites') || '[]'));
  const [ratings, setRatings] = useState<Record<number, number>>(JSON.parse(localStorage.getItem('edu_ratings') || '{}'));

  useEffect(() => {
    localStorage.setItem('edu_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('edu_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="education-page py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Education Platform</h1>
        {educationCategories.map((category) => (
          <div key={category.id} className="mb-16">
            <h2 className="text-2xl font-bold mb-6 pl-4 border-l-4 border-blue-600 text-gray-800">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.courses.map((course) => (
                <div key={course.id} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 relative group">
                  <i 
                    className={`fa-solid fa-heart absolute top-4 right-4 text-xl cursor-pointer transition-colors z-10 ${favorites.includes(course.id) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}
                    onClick={() => toggleFavorite(course.id)}
                  ></i>
                  <div className="overflow-hidden rounded-lg mb-4 h-48 w-full">
                    <img src={`/images/${course.img}`} alt={course.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1" title={course.title}>{course.title}</h3>
                  <div className="flex justify-center space-x-1 text-sm mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <i key={star} className={`fa-solid fa-star cursor-pointer transition-colors ${star <= (ratings[course.id] || 0) ? 'text-yellow-400' : 'text-gray-300'}`} onClick={() => setRatings({...ratings, [course.id]: star})}></i>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mb-4">Instructor: {course.instructor}</p>
                  <Link 
                    to={`/details/course/${course.id}`}
                    state={{ item: { ...course, fullImgPath: `/images/${course.img}` } }}
                    className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    Enroll Now
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;