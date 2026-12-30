import profile from './content/profile.json';
import work from './content/experience.json';
import portfolio from './content/projects.json';

export { profile };

export const experiences = work.experiences.map((role, index) => ({
  ...role,
  id: index + 1,
}));

// Keep the two product case studies first in the gallery and next-project links.
export const allProjects = [...portfolio.projects]
  .sort((a, b) => {
    const featuredA = a.featured && a.homeStory;
    const featuredB = b.featured && b.homeStory;
    if (featuredA && featuredB) return a.title.localeCompare(b.title);
    return Number(Boolean(featuredB)) - Number(Boolean(featuredA));
  })
  .map((project, index) => ({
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

// Keep separate roles at the same company together, in the order set in the editor.
export function groupCompanies(items) {
  const companies = new Map();
  for (const role of items) {
    const key = role.company.trim().toLowerCase();
    if (!companies.has(key)) companies.set(key, []);
    companies.get(key).push(role);
  }
  return Array.from(companies.values());
}
