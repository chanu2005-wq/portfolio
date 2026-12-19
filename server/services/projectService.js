/**
 * Project service - provides project data.
 * Data is sourced from the resume and verified project repositories.
 */
const projects = [
  {
    id: 'automate',
    featured: true,
    title: 'AutoMate — Vehicle Rental System',
    shortDesc: 'Full-stack vehicle rental platform supporting user and administrator roles with JWT authentication and role-based access control.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT'],
    category: 'Full-Stack',
    github: 'https://github.com/chanu2005-wq',
    live: null,
  },
  {
    id: 'ai-blog',
    featured: false,
    title: 'AI-Powered Blog Platform',
    shortDesc: 'Full-stack MERN blogging platform with AI-driven content generation, SEO enhancement, and CDN-optimized media delivery.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini API', 'ImageKit API', 'REST API'],
    category: 'Full-Stack + AI',
    github: 'https://github.com/chanu2005-wq',
    live: null,
  },
  {
    id: 'ai-crm',
    featured: false,
    title: 'AI CRM Dashboard',
    shortDesc: 'Full-stack CRM dashboard for managing leads, customers, and sales pipeline stages with AI-assisted functionality.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT'],
    category: 'Full-Stack + AI',
    github: 'https://github.com/chanu2005-wq',
    live: null,
  },
];

export const projectService = {
  getAllProjects: () => projects,
};
