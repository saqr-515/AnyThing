export type CategoryId = 'education' | 'books' | 'ai-tools' | 'downloads';

export interface Category {
  id: CategoryId;
  title: string;
  path: string;
  icon: string;
  description: string;
}

export interface Resource {
  id: string;
  category: CategoryId;
  title: string;
  provider: string;
  description: string;
  url: string;
  tags: string[];
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All levels';
  free: boolean;
  featured?: boolean;
}

export const categories: Category[] = [
  { id: 'education', title: 'Education', path: '/education', icon: 'fa-graduation-cap', description: 'Trusted free courses and references for programming and computer science.' },
  { id: 'books', title: 'Books & Reading', path: '/books', icon: 'fa-book-open', description: 'Legal free libraries and reading resources in English and Arabic.' },
  { id: 'ai-tools', title: 'AI Tools', path: '/ai-tools', icon: 'fa-robot', description: 'Practical AI assistants and tools, linked directly to their official sites.' },
  { id: 'downloads', title: 'Developer Downloads', path: '/downloads', icon: 'fa-download', description: 'Official downloads for the tools developers actually use every day.' },
];

export const resources: Resource[] = [
  // Education
  { id: 'mdn', category: 'education', title: 'MDN Web Docs', provider: 'Mozilla', description: 'The reference for HTML, CSS and JavaScript, with guides and live examples.', url: 'https://developer.mozilla.org/', tags: ['Web', 'JavaScript', 'Reference'], level: 'All levels', free: true, featured: true },
  { id: 'freecodecamp', category: 'education', title: 'freeCodeCamp', provider: 'freeCodeCamp.org', description: 'Free interactive certifications in web development, data science and more.', url: 'https://www.freecodecamp.org/', tags: ['Web', 'Python', 'Certification'], level: 'Beginner', free: true, featured: true },
  { id: 'cs50', category: 'education', title: 'CS50 Introduction to Computer Science', provider: 'Harvard University', description: 'Harvard’s famous introduction to computer science and programming.', url: 'https://cs50.harvard.edu/x/', tags: ['Computer Science', 'C', 'Python'], level: 'Beginner', free: true },
  { id: 'react-docs', category: 'education', title: 'React Documentation', provider: 'Meta / React Team', description: 'Official React docs with interactive examples and best practices.', url: 'https://react.dev/', tags: ['React', 'Web', 'Frontend'], level: 'Intermediate', free: true },
  { id: 'khan', category: 'education', title: 'Khan Academy', provider: 'Khan Academy', description: 'Free lessons in math, science, computing and more, including Arabic content.', url: 'https://www.khanacademy.org/', tags: ['Math', 'Science', 'Arabic'], level: 'All levels', free: true },
  { id: 'odin', category: 'education', title: 'The Odin Project', provider: 'The Odin Project', description: 'A full free curriculum to become a full-stack web developer.', url: 'https://www.theodinproject.com/', tags: ['Web', 'Full-Stack', 'Curriculum'], level: 'Beginner', free: true },
  // Books
  { id: 'gutenberg', category: 'books', title: 'Project Gutenberg', provider: 'Project Gutenberg', description: 'Over 70,000 free public-domain eBooks to read or download legally.', url: 'https://www.gutenberg.org/', tags: ['Classics', 'eBooks', 'Free'], level: 'All levels', free: true, featured: true },
  { id: 'openlibrary', category: 'books', title: 'Open Library', provider: 'Internet Archive', description: 'An open library catalog with millions of records and borrowable books.', url: 'https://openlibrary.org/', tags: ['Library', 'Catalog', 'Borrow'], level: 'All levels', free: true },
  { id: 'standard-ebooks', category: 'books', title: 'Standard Ebooks', provider: 'Standard Ebooks', description: 'Beautifully formatted public-domain eBooks, free to download.', url: 'https://standardebooks.org/', tags: ['Classics', 'eBooks'], level: 'All levels', free: true },
  { id: 'hindawi', category: 'books', title: 'مؤسسة هنداوي', provider: 'Hindawi Foundation', description: 'آلاف الكتب العربية المجانية في الأدب والعلوم والتاريخ.', url: 'https://www.hindawi.org/', tags: ['Arabic', 'Literature', 'Free'], level: 'All levels', free: true, featured: true },
  { id: 'archive', category: 'books', title: 'Internet Archive', provider: 'Internet Archive', description: 'A digital library of books, software, music and archived web pages.', url: 'https://archive.org/', tags: ['Archive', 'Library', 'History'], level: 'All levels', free: true },
  { id: 'manybooks', category: 'books', title: 'ManyBooks', provider: 'ManyBooks', description: 'Free and discounted eBooks across many genres.', url: 'https://manybooks.net/', tags: ['eBooks', 'Novels'], level: 'All levels', free: true },
  // AI Tools
  { id: 'chatgpt', category: 'ai-tools', title: 'ChatGPT', provider: 'OpenAI', description: 'Conversational AI for writing, coding help, study and brainstorming.', url: 'https://chatgpt.com/', tags: ['Chat', 'Writing', 'Coding'], level: 'All levels', free: true, featured: true },
  { id: 'claude', category: 'ai-tools', title: 'Claude', provider: 'Anthropic', description: 'AI assistant strong at long documents, analysis and careful writing.', url: 'https://claude.ai/', tags: ['Chat', 'Analysis', 'Writing'], level: 'All levels', free: true },
  { id: 'gemini', category: 'ai-tools', title: 'Gemini', provider: 'Google', description: 'Google’s AI assistant integrated with Search and Workspace.', url: 'https://gemini.google.com/', tags: ['Chat', 'Search', 'Google'], level: 'All levels', free: true },
  { id: 'perplexity', category: 'ai-tools', title: 'Perplexity', provider: 'Perplexity AI', description: 'AI search engine that answers with cited sources.', url: 'https://www.perplexity.ai/', tags: ['Search', 'Research'], level: 'All levels', free: true, featured: true },
  { id: 'copilot', category: 'ai-tools', title: 'Microsoft Copilot', provider: 'Microsoft', description: 'AI assistant for chat, image creation and productivity.', url: 'https://copilot.microsoft.com/', tags: ['Chat', 'Images', 'Productivity'], level: 'All levels', free: true },
  { id: 'huggingface', category: 'ai-tools', title: 'Hugging Face', provider: 'Hugging Face', description: 'Open models, datasets and demos for machine learning builders.', url: 'https://huggingface.co/', tags: ['Models', 'Open Source', 'ML'], level: 'Advanced', free: true },
  // Downloads
  { id: 'vscode', category: 'downloads', title: 'Visual Studio Code', provider: 'Microsoft', description: 'Free code editor for Windows, macOS and Linux.', url: 'https://code.visualstudio.com/download', tags: ['Editor', 'Coding'], level: 'All levels', free: true, featured: true },
  { id: 'git', category: 'downloads', title: 'Git', provider: 'Git Project', description: 'The version control system used by developers everywhere.', url: 'https://git-scm.com/downloads', tags: ['Version Control', 'Coding'], level: 'All levels', free: true },
  { id: 'nodejs', category: 'downloads', title: 'Node.js', provider: 'OpenJS Foundation', description: 'JavaScript runtime for building servers and tools.', url: 'https://nodejs.org/en/download', tags: ['JavaScript', 'Backend'], level: 'All levels', free: true },
  { id: 'python', category: 'downloads', title: 'Python', provider: 'Python Software Foundation', description: 'Official Python downloads for every platform.', url: 'https://www.python.org/downloads/', tags: ['Python', 'Programming'], level: 'All levels', free: true, featured: true },
  { id: 'android-studio', category: 'downloads', title: 'Android Studio', provider: 'Google', description: 'The official IDE for Android app development.', url: 'https://developer.android.com/studio', tags: ['Android', 'Mobile', 'IDE'], level: 'Intermediate', free: true },
  { id: 'postman', category: 'downloads', title: 'Postman', provider: 'Postman', description: 'Test and document APIs with a friendly interface.', url: 'https://www.postman.com/downloads/', tags: ['API', 'Testing'], level: 'Intermediate', free: true },
];

export const categoryById = (id: CategoryId): Category =>
  categories.find((c) => c.id === id) as Category;

export const resourcesByCategory = (id: CategoryId): Resource[] =>
  resources.filter((r) => r.category === id);
