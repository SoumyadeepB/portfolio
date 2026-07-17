export const SITE = Object.freeze({
  name: 'Soumyadeep Bhattacharjee',
  shortName: 'Soumyadeep',
  role: 'Founding Engineer · AI/ML',
  location: 'Munich / DE',
  email: 'soumyadeep.bh1994@gmail.com',
  portrait: 'GitHub.jpg',
})

export const NAV_ITEMS = Object.freeze([
  { label: 'Intro', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Awards', href: '#achievements' },
])

export const SOCIAL_LINKS = Object.freeze([
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/SoumyadeepB',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/soumyadeepb',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    url: `mailto:${SITE.email}`,
    external: false,
  },
])
