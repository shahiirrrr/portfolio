import astroIcon from '@/assets/icons/tech/astro.svg';
import claudeIcon from '@/assets/icons/tech/claude.svg';
import figmaIcon from '@/assets/icons/tech/figma.svg';
import githubIcon from '@/assets/icons/tech/github.svg';
import chatgptIcon from '@/assets/icons/toolkit/chatgpt.svg';
import vscodeIcon from '@/assets/icons/toolkit/vscode.svg';
import bigcommerceIcon from '@/assets/icons/tech/bigcommerce-logo.svg';
import css3Icon from '@/assets/icons/tech/css3.svg';
import djangoIcon from '@/assets/icons/tech/django.svg';
import framerMotionIcon from '@/assets/icons/tech/framer-motion.svg';
import gsapIcon from '@/assets/icons/tech/gsap.svg';
import html5Icon from '@/assets/icons/tech/html5.svg';
import nextjsIcon from '@/assets/icons/tech/nextjs.svg';
import nodejsIcon from '@/assets/icons/tech/nodejs.svg';
import pythonIcon from '@/assets/icons/tech/python.svg';
import reactIcon from '@/assets/icons/tech/react.svg';
import tailwindIcon from '@/assets/icons/tech/tailwind.svg';
import viteIcon from '@/assets/icons/tech/vite.svg';
import cloudSecurityImage from '@/assets/images/about/learning-cloud-cyber-security.png';
import computerScienceImage from '@/assets/images/about/learning-computer-science.png';
import pythonFullStackImage from '@/assets/images/about/learning-python-full-stack.png';
import type { PanelItem, StatItem, TechItem } from '@/types';

export const ABOUT_HERO = {
  title: 'I’m Shahir. I build storefronts and web apps.',
  intro:
    'I’m a frontend developer from Wayanad, Kerala. I work with React and commerce APIs, and care as much about how a page feels on a phone as how the code holds up a year later.',
  primaryCta: { label: 'Work with me', href: '/contact/' },
} as const;

export interface StackDiscipline {
  title: string;
  tools: (TechItem & { use: string })[];
}

export const STACK: StackDiscipline[] = [
  {
    title: 'Design & development',
    tools: [
      { name: 'Figma', icon: figmaIcon, use: 'Explore layouts and prototype interactions.' },
      { name: 'VS Code', icon: vscodeIcon, use: 'Write, navigate and debug application code.' },
      { name: 'Claude', icon: claudeIcon, use: 'Explore implementation choices and review code.' },
      {
        name: 'ChatGPT',
        icon: chatgptIcon,
        use: 'Work through ideas and tricky debugging questions.',
      },
      { name: 'GitHub', icon: githubIcon, use: 'Manage source code and review changes.' },
    ],
  },
  {
    title: 'Frameworks',
    tools: [
      {
        name: 'React',
        use: 'Build reusable components for storefronts and booking flows.',
        icon: reactIcon,
      },
      {
        name: 'Next.js',
        use: 'Render pages on the server and connect them to live application data.',
        icon: nextjsIcon,
      },
      {
        name: 'Astro',
        use: 'Build content-focused pages and add interactivity where it is needed.',
        icon: astroIcon,
      },
      {
        name: 'Vite',
        use: 'Get fast feedback while developing and bundle the finished frontend.',
        icon: viteIcon,
      },
    ],
  },
  {
    title: 'Languages',
    tools: [
      {
        name: 'Python',
        use: 'Process camera landmarks and check a learner’s yoga pose.',
        icon: pythonIcon,
      },
      {
        name: 'JavaScript',
        use: 'Connect forms, menus and other interface controls to application state.',
        tile: { text: 'JS', background: '#f7df1e', color: '#0b0b0b' },
      },
      {
        name: 'HTML5',
        use: 'Give pages a structure that works with a keyboard and screen reader.',
        icon: html5Icon,
      },
      {
        name: 'CSS3',
        use: 'Shape responsive layouts, typography and transitions across screen sizes.',
        icon: css3Icon,
      },
    ],
  },
  {
    title: 'Styling & Motion',
    tools: [
      {
        name: 'Tailwind CSS',
        use: 'Keep spacing and layout consistent across patient and admin screens.',
        icon: tailwindIcon,
      },
      {
        name: 'GSAP',
        use: 'Sequence movement and tie animation progress to the scroll position.',
        icon: gsapIcon,
      },
      {
        name: 'Framer Motion',
        use: 'Animate React components as they enter, change layout and leave.',
        icon: framerMotionIcon,
      },
    ],
  },
  {
    title: 'Commerce & Backend',
    tools: [
      {
        name: 'BigCommerce',
        use: 'Connect a headless storefront to its catalog and B2B buying journeys.',
        icon: bigcommerceIcon,
      },
      {
        name: 'Node.js',
        use: 'Run JavaScript on the server and connect services through APIs.',
        icon: nodejsIcon,
      },
      {
        name: 'Django',
        use: 'Build Python web applications backed by models, views and a database.',
        icon: djangoIcon,
      },
    ],
  },
];

/** Figma: 04 Principles. */
export const PRINCIPLES: PanelItem[] = [
  {
    title: 'Performance is a feature',
    body: 'Every kilobyte is a choice. I budget JavaScript like money and measure on real, slow devices.',
  },
  {
    title: 'Accessible by default',
    body: 'Semantic HTML first, keyboard paths always, motion that respects prefers-reduced-motion.',
  },
  {
    title: 'Motion with meaning',
    body: "Animation should explain what changed — never just decorate. 60fps or it doesn't ship.",
  },
];

export interface LearningItem {
  kind: string;
  title: string;
  institution: string;
  period: string;
  image: ImageMetadata;
}

export const LEARNING: LearningItem[] = [
  {
    kind: 'Degree',
    title: 'B.Sc. Computer Science',
    institution: 'University of Calicut',
    period: '2021 — 2023',
    image: computerScienceImage,
  },
  {
    kind: 'Training',
    title: 'Python Full Stack',
    institution: 'Synnefo Solutions',
    period: 'Dec 2023',
    image: pythonFullStackImage,
  },
  {
    kind: 'Workshop',
    title: 'Cloud & Cyber Security',
    institution: 'Jetking workshop',
    period: 'Jul 2023',
    image: cloudSecurityImage,
  },
];

export const ABOUT_STATS: StatItem[] = [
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
