// Projects shown on the Work page and (the featured ones) on Home.
// TODO: every entry below is a placeholder. Replace them with real projects.

export type Project = {
  title: string;
  summary: string;
  role: string;
  year: string;
  tags: string[];
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Project One (placeholder)',
    summary: 'TODO: one or two sentences on the problem and what you built.',
    role: 'TODO: your role',
    year: '2026',
    tags: ['TODO', 'tag'],
    featured: true,
  },
  {
    title: 'Project Two (placeholder)',
    summary: 'TODO: what it does, who it was for, and the result.',
    role: 'TODO: your role',
    year: '2025',
    tags: ['TODO'],
    featured: true,
  },
  {
    title: 'Project Three (placeholder)',
    summary: 'TODO: a side project or open-source work worth showing.',
    role: 'TODO: your role',
    year: '2024',
    tags: ['TODO'],
    link: 'https://github.com/barobba',
  },
];
