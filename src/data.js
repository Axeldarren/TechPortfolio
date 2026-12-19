import profile from './content/profile.json';
import work from './content/experience.json';
import portfolio from './content/projects.json';

export { profile };

export const experiences = work.experiences.map((role, index) => ({
  ...role,
  id: index + 1,
}));

export const allProjects = portfolio.projects.map((project, index) => ({
  ...project,
  id: index + 1,
}));

export const typeLabels = {
  product: 'Product',
  engineering: 'Engineering',
  cloud: 'Cloud',
  ai: 'AI/ML',
  management: 'Management',
  qa: 'QA',
};
