import type { SocialLink } from '../types/index.ts';

/**
 * Single source of truth for site identity. Values come from the Figma design
 * and its dev notes unless marked PLACEHOLDER.
 *
 * Imported by `astro.config.ts`, so this file must use relative imports only
 * (no `@/` alias) and must not import from `astro:*` modules.
 */
interface SiteConfig {
  url: string;
  name: string;
  fullName: string;
  jobTitle: string;
  description: string;
  location: string;
  availability: string;
  locale: string;
  ogLocale: string;
  email: string;
  phone: { label: string; href: string };
  twitterHandle: string;
  cvPath: string;
  contactEndpoint: string;
}

export const SITE: SiteConfig = {
  /** Production origin, no trailing slash. Must match the host Vercel serves (non-www redirects to www). */
  url: 'https://www.shahir.in',
  /** Short name used in the design (Home heading, footer wordmark). */
  name: 'Shahir',
  /** Public full name, used in page titles, social tags and structured data. */
  fullName: 'Shahir Farhan',
  jobTitle: 'Frontend Engineer',
  description:
    'Shahir Farhan is a frontend developer in Kerala building Next.js web apps and headless storefronts. Open to full-time roles and freelance projects.',
  location: 'Wayanad, Kerala',
  availability: 'Open to full-time, remote & freelance work',
  locale: 'en',
  ogLocale: 'en_US',
  email: 'shahirp.official@gmail.com',
  phone: { label: '+91 88918 73321', href: 'tel:+918891873321' },
  /** No X/Twitter account in the design — leave empty to omit the meta tag. */
  twitterHandle: '',
  /** The /cv/ page saved as a PDF, in /public. Search engines already list this address. */
  cvPath: '/ShahirFarhan.pdf',
  /**
   * PLACEHOLDER — form backend URL (e.g. https://formspree.io/f/xxxxxxxx).
   * The site is static, so the contact form posts to an external endpoint.
   * While empty, the form falls back to opening the visitor's mail client.
   */
  contactEndpoint: '',
};

/** Order matches the design. Profiles supplied by the owner. */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/shahiirrrr' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shahiirrrr/' },
  { label: 'Instagram', href: 'https://www.instagram.com/shahiirrrr' },
  { label: 'WhatsApp', href: 'https://wa.me/918891873321' },
];
