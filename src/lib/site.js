export const site = {
  title: 'Galuh Sahid',
  description:
    'Machine learning engineer building practical AI systems, with interests spanning long-distance hiking, urban sketching, and street photography.',
  url: 'https://galuhsahid.com',
  author: 'Galuh Sahid'
};

export const contactLinks = [
  { href: 'https://git.velouria.dev/gal', label: 'Gitea' },
  { href: 'https://linkedin.com/in/galuhsahid', label: 'LinkedIn' },
  { href: 'mailto:galuh.sahid@protonmail.com', label: 'Email' },
];

export const experience = [
  {
    role: 'Senior Machine Learning Engineer',
    company: 'Parloa',
    period: 'Nov 2025 — Present',
  },
  {
    role: 'Machine Learning Engineer',
    company: 'Parloa',
    period: '2025 — Nov 2025',
  },
  {
    role: 'Senior Machine Learning Engineer',
    company: 'Delivery Hero',
    period: '2023 — 2024',
  },
  {
    role: 'Software Engineer',
    company: 'Twitter',
    period: '2021 — 2023',
  },
  {
    role: 'Data Scientist',
    company: 'GoTo Group',
    period: '2019 — 2021',
  },
  {
    role: 'Data Engineer',
    company: 'GoTo Group',
    period: '2019',
  },
  {
    role: 'Data Engineer',
    company: 'Midtrans',
    period: '2018',
  },
];

import talks from '../_data/talks.json';

export const publications = talks.map(({ year, title, event, href }) => ({
  year,
  text: event ? `${title}, ${event}` : title,
  ...(href ? { href } : {}),
}));
