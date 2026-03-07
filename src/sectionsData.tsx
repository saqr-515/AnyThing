export interface Section {
  id: number;
  title: string;
  link: string;
  img: string;
  desc: string;
  class: string;
}

export const sections: Section[] = [
    { 
      id: 1, 
      title: "Education", 
      link: "/education", 
      img: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Explore our educational resources and articles.", 
      class: "edu" 
    },
    { 
      id: 2, 
      title: "About Arabic", 
      link: "/about-arabic", 
      img: "https://images.pexels.com/photos/4019754/pexels-photo-4019754.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Learn more about the Arabic language and its sciences.", 
      class: "arb" 
    },
    { 
      id: 3, 
      title: "Religious Sciences", 
      link: "/religious-sciences", 
      img: "https://images.pexels.com/photos/2233416/pexels-photo-2233416.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Deepen your knowledge in various religious sciences.", 
      class: "reg" 
    },
    { 
      id: 4, 
      title: "Books And Novels", 
      link: "/books", 
      img: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Discover a world of books and captivating novels.", 
      class: "book" 
    },
    { 
      id: 5, 
      title: "Sport", 
      link: "/sports", 
      img: "https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Stay updated with the latest in the world of sports.", 
      class: "sport" 
    },
    { 
      id: 6, 
      title: "Download", 
      link: "/download", 
      img: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Find and download useful programs and applications.", 
      class: "download" 
    },
    { 
      id: 7, 
      title: "Companies And Brands", 
      link: "/companies", 
      img: "https://images.pexels.com/photos/3183158/pexels-photo-3183158.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Get to know leading companies and famous brands.", 
      class: "blue" 
    },
    { 
      id: 8, 
      title: "Investment Estate", 
      link: "/investment", 
      img: "https://images.pexels.com/photos/164527/pexels-photo-164527.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Insights into real estate investment opportunities.", 
      class: "invst" 
    },
    { 
      id: 9, 
      title: "Safety And Security", 
      link: "/security", 
      img: "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Learn about safety procedures and security measures.", 
      class: "safety" 
    },
    { 
      id: 10, 
      title: "Games", 
      link: "/games", 
      img: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Explore a variety of entertaining games.", 
      class: "game" 
    },
    { 
      id: 11, 
      title: "Artificial Intelligence Tools", 
      link: "/ai-tools", 
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Discover the latest tools in artificial intelligence.", 
      class: "ai" 
    },
    { 
      id: 12, 
      title: "Movies And Series", 
      link: "/movies", 
      img: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Watch the best movies and series online.", 
      class: "mov" 
    },
];