export interface Section {
  id: number;
  title: string;
  link: string;
  img: string;
  desc: string;
  class: string;
}

export const sections: Section[] = [
    { id: 1, title: "Education", link: "/education", img: "course-01.jpg", desc: "Explore our educational resources and articles.", class: "edu" },
    { id: 2, title: "About Arabic", link: "/about-arabic", img: "course-05.jpg", desc: "Learn more about the Arabic language and its sciences.", class: "arb" },
    { id: 3, title: "Religious Sciences", link: "/religious-sciences", img: "course-01.jpg", desc: "Deepen your knowledge in various religious sciences.", class: "reg" },
    { id: 4, title: "Books And Novels", link: "/books", img: "course-02.jpg", desc: "Discover a world of books and captivating novels.", class: "book" },
    { id: 5, title: "Sport", link: "/sports", img: "course-03.jpg", desc: "Stay updated with the latest in the world of sports.", class: "sport" },
    { id: 6, title: "Download", link: "/download", img: "course-04.jpg", desc: "Find and download useful programs and applications.", class: "download" },
    { id: 7, title: "Companies And Brands", link: "/companies", img: "course-05.jpg", desc: "Get to know leading companies and famous brands.", class: "blue" },
    { id: 8, title: "Investment Estate", link: "/investment", img: "course-01.jpg", desc: "Insights into real estate investment opportunities.", class: "invst" },
    { id: 9, title: "Safety And Security", link: "/security", img: "course-05.jpg", desc: "Learn about safety procedures and security measures.", class: "safety" },
    { id: 10, title: "Games", link: "/games", img: "course-04.jpg", desc: "Explore a variety of entertaining games.", class: "game" },
    { id: 11, title: "Artificial Intelligence Tools", link: "/ai-tools", img: "course-03.jpg", desc: "Discover the latest tools in artificial intelligence.", class: "ai" },
    { id: 12, title: "Movies And Series", link: "/movies", img: "course-02.jpg", desc: "Watch the best movies and series online.", class: "mov" },
];