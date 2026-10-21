export const profile = {
  name: 'Neeraj Kumhar',
  title: 'Full-Stack Developer',
  location: 'Jodhpur, Rajasthan',
  availability: 'Remote ready',
  email: 'neerajarod@gmail.com',
  phone: '+91 7878-539633',
  links: {
    github: 'https://github.com/Neerajkumhar',
    linkedin: 'https://www.linkedin.com/in/neeraj-kumhar/',
    leetcode: 'https://leetcode.com/u/neerajkumhar2005',
  },
  resume: '/img/resume.pdf',
  images: {
    portrait: { src: '/img/profile.webp', width: 500, height: 500, alt: 'Portrait of Neeraj Kumhar' },
    desk: {
      src: '/img/heroimg.webp',
      width: 600,
      height: 400,
      alt: 'Neeraj Kumhar working at a desk',
    },
    about: { src: '/img/2.webp', width: 600, height: 400, alt: 'Photograph of Neeraj Kumhar' },
  },
  summary:
    'Full-stack developer with 3+ years building production web applications in the MERN and Next.js ecosystems. I work on real-time systems, multi-vendor commerce, and the performance work that keeps them fast — including a 35% bundle-size reduction on production builds and storefront loads held under 1.2s through caching.',
};

export const stats = [
  { value: '3+', label: 'Years experience' },
  { value: '30', label: 'Public repositories' },
  { value: '109', label: 'LeetCode solved' },
  { value: '2', label: 'Degrees in CS & robotics' },
];

export const skills = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'dnd-kit', 'Chart.js'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Python', 'Django', 'Socket.io', 'PostgreSQL', 'MongoDB'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'AWS', 'Git', 'CI/CD', 'Vercel', 'Postman'],
  },
  {
    category: 'Core Concepts',
    items: ['Real-time Systems', 'API Optimization', 'RBAC', 'System Design', 'Data Structures'],
  },
];

// Every role here appears verbatim in resume.pdf. Nothing inferred.
export const experience = [
  {
    title: 'Freelance Full-Stack Developer',
    company: 'Independent',
    period: '2023 – Present',
    location: 'Remote',
    summary:
      'Deliver end-to-end web applications for clients using React, Node.js, and Next.js, from first implementation through to a production deploy.',
    achievements: [
      'Build secure, scalable APIs and optimise performance across multiple projects.',
      'Work directly with clients and designers to refine UX and ship production-ready builds.',
    ],
  },
  {
    title: 'Web Developer Intern',
    company: 'TechFrigate',
    period: 'Jan 2025 – Jun 2025',
    location: 'Remote / Hybrid',
    summary:
      'Developed reusable frontend components and backend endpoints for live production systems.',
    achievements: [
      'Improved reliability through systematic bug fixing and code review.',
      'Contributed within agile sprints and helped increase overall test coverage.',
    ],
  },
  {
    title: 'Python Trainee',
    company: 'WsCube Tech',
    period: 'May 2024 – Jul 2024',
    location: 'Jodhpur, Rajasthan',
    summary:
      'Built full-stack mini-projects focused on Python, REST API design, and deployment.',
    achievements: ['Integrated 10+ third-party tools and libraries to solve practical business problems.'],
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Jodhpur Institute of Engineering and Technology (JIET)',
    period: '2024 – Present',
    location: 'Jodhpur, Rajasthan',
  },
  {
    degree: 'Diploma in Automation & Robotics',
    institution: 'Government Polytechnic College',
    period: '2022 – 2024',
    location: 'Jodhpur, Rajasthan',
  },
];

export const capabilities = [
  {
    title: 'Real-time systems',
    body: 'Socket.io channels, presence tracking, and race-condition handling for concurrent users. Role-based access control across admin, manager, and team roles, enforced on the server.',
  },
  {
    title: 'Commerce at scale',
    body: 'Multi-vendor catalogues past 500 SKUs, Stripe checkout, and MongoDB aggregation pipelines that keep filtered, paginated queries under 100ms.',
  },
  {
    title: 'Performance work',
    body: 'Bundle reduction, server-side reports and rendering, image pipelines, and caching — measured outcomes rather than tuning for its own sake.',
  },
];

export interface FeaturedProject {
  name: string;
  type: string;
  stack: string[];
  problem: string;
  contribution: string;
  decisions: string[];
  outcomes: string[];
  // Lowercased GitHub repo names this project is known by. Used to attach a
  // real source link when the live repo feed contains a match. Empty is fine:
  // the UI then links to the GitHub profile without claiming a specific repo.
  repoAliases: string[];
}

// Key projects from resume.pdf. Every field below restates facts already in
// resume.pdf or the accompanying published article — nothing is inferred.
export const featuredProjects: FeaturedProject[] = [
  {
    name: 'Culturcraft',
    type: 'Multi-vendor e-commerce',
    stack: ['React', 'Redux', 'MongoDB', 'Stripe', 'Socket.io'],
    problem:
      'A marketplace where several vendors list into one catalogue of 500+ SKUs, with stock moving during live checkout.',
    contribution:
      'Full-stack build: the React storefront and cart, the Socket.io inventory layer, and the MongoDB aggregation pipelines behind listing and search.',
    decisions: [
      'Normalised the Redux store by id so a Socket.io stock update touches one SKU instead of re-rendering the catalogue.',
      'Used $facet aggregation pipelines so filtered, paginated listings return results and total counts in a single query.',
      'Room-per-product Socket.io channels with batched client updates to survive high-frequency stock changes.',
    ],
    outcomes: [
      'Multi-vendor store handling 500+ SKUs.',
      'Stripe checkout integrated, load times under 1.2s via caching.',
    ],
    repoAliases: ['culturcraft', 'cultur-craft', 'culturaft-2.0', 'culturaft'],
  },
  {
    name: 'TaskFlow',
    type: 'Real-time task board',
    stack: ['Next.js', 'Node.js', 'Socket.io', 'dnd-kit'],
    problem:
      'A shared task board where several people edit the same project at once without overwriting each other.',
    contribution:
      'The realtime server, the drag-and-drop board, and the role model that decides who can move, edit, or delete a task.',
    decisions: [
      'dnd-kit for accessible drag-and-drop rather than a bespoke pointer implementation.',
      'Role-based access control across admin, manager, and team roles enforced on the server, not just the UI.',
      'Broadcast over Socket.io so a move appears on every open board without a refresh.',
    ],
    outcomes: [
      'Real-time board with drag-and-drop.',
      'RBAC for admin, manager, and team roles.',
    ],
    repoAliases: ['taskflow', 'task-flow'],
  },
  {
    name: 'Employee Management System',
    type: 'HR dashboard',
    stack: ['React', 'Express', 'PostgreSQL', 'TypeScript'],
    problem:
      'HR teams tracking attendance and running payroll from spreadsheets, with no reliable record of who worked when.',
    contribution:
      'The dashboard, the payroll and attendance logic, and the server-side report generation.',
    decisions: [
      'PostgreSQL schema with typed access through TypeScript on both sides of the API.',
      'PDF reports generated server-side so a payslip is a single request, not a client-side render.',
    ],
    outcomes: [
      'Payroll automation and attendance tracking.',
      'Downloadable PDF reports generated on the server.',
    ],
    repoAliases: [
      'employee-management-system',
      'employee-management',
      'employeemanagement',
      'vagwiin-emp',
      'vagwiinemp',
    ],
  },
  {
    name: 'PropertyPulse',
    type: 'Property discovery platform',
    stack: ['TypeScript', 'React'],
    problem:
      'Property search that has to stay usable when the listing set is large and visitors filter by location, price, and features.',
    contribution:
      'A property discovery front end: advanced search and filtering, an interface for browsing listings, and virtual-tour entry points.',
    decisions: [
      'Typed the application end to end with TypeScript to keep listing and search models consistent across the interface.',
      'Structured search and filters around how people actually shortlist a property, rather than a single keyword box.',
    ],
    outcomes: [
      'Advanced property search with filtering.',
      'Virtual-tour and guidance flow for browsing listings.',
    ],
    repoAliases: ['propertypulse', 'property-pulse'],
  },
  {
    name: 'TalentTap',
    type: 'Recruitment workflow',
    stack: ['TypeScript', 'Node.js'],
    problem:
      'A hiring workflow that spans postings, applications, and candidate review, built as a typed full-stack application.',
    contribution:
      'A TypeScript full-stack application covering the hiring workflow from the API through to the review interface.',
    decisions: [
      'Typed the client and server together with TypeScript so the hiring workflow stays consistent across the stack.',
    ],
    outcomes: ['Typed full-stack hiring workflow.'],
    repoAliases: ['talenttap', 'talent-tap'],
  },
  {
    name: 'Parallel Image Processing System',
    type: 'Systems project',
    stack: ['C++', 'OpenMP'],
    problem:
      'Batch image operations that were slow when processed one at a time.',
    contribution:
      'A shared-memory parallel pipeline that spreads batch image work across available cores.',
    decisions: [
      'Split the batch across worker threads with OpenMP so image operations run concurrently rather than serially.',
    ],
    outcomes: ['Parallel processing pipeline for batch image operations.'],
    repoAliases: ['parallel-image-processing-system', 'parallel-image-processing'],
  },
];

export const contactChannels = [
  { label: 'Email', value: 'neerajarod@gmail.com', href: 'mailto:neerajarod@gmail.com' },
  { label: 'Phone', value: '+91 7878-539633', href: 'tel:+917878539633' },
  { label: 'GitHub', value: 'github.com/Neerajkumhar', href: 'https://github.com/Neerajkumhar' },
  { label: 'LinkedIn', value: 'linkedin.com/in/neeraj-kumhar', href: 'https://www.linkedin.com/in/neeraj-kumhar/' },
  { label: 'LeetCode', value: 'leetcode.com/u/neerajkumhar2005', href: 'https://leetcode.com/u/neerajkumhar2005' },
];