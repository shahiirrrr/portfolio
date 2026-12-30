import type { SeoImage } from '@/types';

import { SITE } from './site.ts';

/** Site-wide SEO defaults. Pages override these through the `seo` layout prop. */
export const SEO_DEFAULTS = {
  /** Used verbatim as the homepage <title>. */
  homeTitle: `${SITE.fullName} — React & Next.js Frontend Developer, Kerala`,
  /** Appended to every other page title: `Contact — Shahir Farhan`. */
  titleSeparator: ' — ',
  description: SITE.description,
  /** 1200×630 social preview: the Home hero photo with the name and role below it. */
  image: {
    src: '/images/og-default.jpg',
    alt: `${SITE.fullName}, React & Next.js frontend developer in Kerala, standing in a field at sunset`,
  } satisfies SeoImage,
  robotsIndex: 'index, follow, max-image-preview:large',
  robotsNoindex: 'noindex, nofollow',
} as const;
