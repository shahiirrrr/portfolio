import planArt from '@/assets/images/process/puzzle-plan.webp';
import buildArt from '@/assets/images/process/puzzle-build.webp';
import animateArt from '@/assets/images/process/puzzle-animate.webp';
import shipArt from '@/assets/images/process/puzzle-ship.webp';
import astroIcon from '@/assets/icons/tech/astro.svg';
import claudeIcon from '@/assets/icons/tech/claude.svg';
import figmaIcon from '@/assets/icons/tech/figma.svg';
import githubIcon from '@/assets/icons/tech/github.svg';
import lighthouseIcon from '@/assets/icons/tech/lighthouse.svg';
import viteIcon from '@/assets/icons/tech/vite.svg';
import zohoIcon from '@/assets/icons/tech/zoho.svg';
import bigcommerceIcon from '@/assets/icons/tech/bigcommerce-logo.svg';
import css3Icon from '@/assets/icons/tech/css3.svg';
import framerMotionIcon from '@/assets/icons/tech/framer-motion.svg';
import graphqlIcon from '@/assets/icons/tech/graphql.svg';
import gsapIcon from '@/assets/icons/tech/gsap.svg';
import handlebarsIcon from '@/assets/icons/tech/handlebars.svg';
import html5Icon from '@/assets/icons/tech/html5.svg';
import nextjsIcon from '@/assets/icons/tech/nextjs.svg';
import reactIcon from '@/assets/icons/tech/react.svg';
import sassIcon from '@/assets/icons/tech/sass.svg';
import shopifyIcon from '@/assets/icons/tech/shopify.svg';
import tailwindIcon from '@/assets/icons/tech/tailwind.svg';
import threejsIcon from '@/assets/icons/tech/threejs.svg';
import type { PanelItem, StatItem, TechItem } from '@/types';

/** Logo marquee under the Home hero, in design order. */
export const MARQUEE_TECH: TechItem[] = [
  { name: 'React', icon: reactIcon },
  { name: 'Next.js', icon: nextjsIcon },
  { name: 'TypeScript', tile: { text: 'TS', background: '#3178c6', color: '#ffffff' } },
  { name: 'JavaScript', tile: { text: 'JS', background: '#f7df1e', color: '#0b0b0b' } },
  { name: 'Tailwind CSS', icon: tailwindIcon },
  { name: 'GSAP', icon: gsapIcon },
  { name: 'Astro', icon: astroIcon },
  { name: 'HTML5', icon: html5Icon },
  { name: 'CSS3', icon: css3Icon },
  { name: 'SCSS', icon: sassIcon },
  { name: 'Shopify', icon: shopifyIcon },
  { name: 'BigCommerce', icon: bigcommerceIcon },
  { name: 'Stencil', tile: { text: 'St', background: '#f5f5f5', color: '#0b0b0b' } },
  { name: 'Handlebars', icon: handlebarsIcon },
  { name: 'GraphQL', icon: graphqlIcon },
  { name: 'Framer Motion', icon: framerMotionIcon },
  { name: 'Three.js', icon: threejsIcon },
];

export const PROCESS_STEPS = [
  {
    title: 'Plan',
    body: 'Map the screens and data.',
    art: planArt,
    color: '#fc7247',
  },
  {
    title: 'Build',
    body: 'Code the interface.',
    art: buildArt,
    color: '#fecd4c',
  },
  {
    title: 'Animate',
    body: 'Give each gesture timing.',
    art: animateArt,
    color: '#f68cc9',
  },
  {
    title: 'Ship',
    body: 'Test, release and measure.',
    art: shipArt,
    color: '#a68cfc',
  },
];

export type CapabilityPreview = 'workflow' | 'modules' | 'interface';
export const CAPABILITIES: (PanelItem & { preview: CapabilityPreview })[] = [
  {
    title: 'Agentic workflow',
    preview: 'workflow',
    body: 'I use AI agents to review changes and run checks before shipping.',
    tools: [
      { name: 'Claude', icon: claudeIcon },
      { name: 'Figma MCP', icon: figmaIcon },
      { name: 'GitHub', icon: githubIcon },
      { name: 'Zoho', icon: zohoIcon },
    ],
  },
  {
    title: 'Micro frontends',
    preview: 'modules',
    body: 'I connect independently built apps into one consistent interface.',
    // PLACEHOLDER: tool picks to be confirmed by the owner.
    tools: [
      { name: 'React', icon: reactIcon },
      { name: 'Next.js', icon: nextjsIcon },
      { name: 'Vite', icon: viteIcon },
      { name: 'TypeScript', tile: { text: 'TS', background: '#3178c6', color: '#ffffff' } },
    ],
  },
  {
    title: 'Performance first',
    preview: 'interface',
    body: 'I test load speed, responsiveness and keyboard access as I build.',
    // PLACEHOLDER: tool picks to be confirmed by the owner.
    tools: [
      { name: 'Lighthouse', icon: lighthouseIcon },
      { name: 'Astro', icon: astroIcon },
      { name: 'HTML5', icon: html5Icon },
    ],
  },
];

export const HOME_STATS: StatItem[] = [
  {
    value: '3+',
    label: 'Years shipping code',
    description: 'I built web apps with Python and Django before moving into React and Next.js.',
  },
  {
    value: '20+',
    label: 'Projects collaborated on',
    description:
      'My work includes the Nextbase storefront and the patient booking experience for Ealzo.',
  },
  {
    value: '4',
    label: 'Teams worked with',
    description: 'I’ve built software with Regional, Synnefo, Neopraxis and now Noviindus.',
  },
  {
    value: '3',
    label: 'Certifications earned',
    description:
      'Alongside my computer science degree, I studied full-stack Python and cloud security.',
  },
];
