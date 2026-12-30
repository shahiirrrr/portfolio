/**
 * Copy used only by the CV page (`/cv/`) and the PDF printed from it. Work
 * history comes from `experience.ts` and education from `about.ts`. Every skill
 * is one already named elsewhere on the site.
 */
export const CV = {
  role: 'Frontend Developer · React & Next.js',
  location: 'Kerala, India',
  summary:
    'Frontend developer with 3+ years building web apps, now focused on React and Next.js. I have built the frontends of a doctor-booking platform and a digital business card product, and delivered a headless BigCommerce B2B storefront. I care about performance, accessibility and code that stays easy to change.',
} as const;

export const CV_SKILLS: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Python'] },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Astro', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
  },
  { label: 'Commerce', items: ['BigCommerce B2B Edition', 'Storefront APIs', 'Stencil'] },
  { label: 'Backend', items: ['Node.js', 'Django', 'Flask', 'REST APIs', 'MySQL'] },
  { label: 'Tools', items: ['Figma', 'GitHub', 'VS Code', 'Claude'] },
];
