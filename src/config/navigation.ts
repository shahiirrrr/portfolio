import type { NavItem } from '@/types';

/** Primary navigation, in design order. Rendered by the header, mobile menu and footer. */
export const MAIN_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/** Page for people hiring a freelancer. Linked from the footer, Home hero and About, not the header. */
export const FREELANCE_LINK: NavItem = {
  label: 'Freelance web developer',
  href: '/freelance-web-developer-kerala/',
};
