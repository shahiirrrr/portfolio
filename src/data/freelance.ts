import { CONTACT_FAQ } from '@/data/contact';

/**
 * Copy for the freelance page (`/freelance-web-developer-kerala/`), from the owner's
 * SEO plan. The projects were built in employed roles, so the page must keep
 * saying so and never present them as freelance clients.
 */
export const FREELANCE_HERO = {
  intro:
    'I’m Shahir, a freelance frontend developer from Wayanad, working in Kozhikode. I build fast websites, web apps and online stores with Next.js and React, for clients in Kerala and remotely.',
} as const;

export const FREELANCE_SERVICES: { title: string; body: string }[] = [
  {
    title: 'Web apps',
    body: 'Booking systems, dashboards and customer portals. Ealzo, for example, has separate apps for patients, hospitals and doctors, all working from the same bookings.',
  },
  {
    title: 'Headless stores',
    body: 'React storefronts on BigCommerce, connected to the services your shop depends on, from product bundles to address lookup and fitting bookings.',
  },
  {
    title: 'Websites and landing pages',
    body: 'Pages that are quick to load and easy to use on a phone, so visitors can see what you offer and get in touch.',
  },
  {
    title: 'Design to code',
    body: 'Your Figma file as a working, responsive site that stays true to the design.',
  },
];

/** Project slugs shown under "Work I've done", in this order. */
export const FREELANCE_PROJECTS = ['ealzo', 'tiebiss', 'nextbase'];

export const FREELANCE_WORK_NOTE =
  'I built Ealzo and Tiebiss at Noviindus Technologies, and Nextbase at Neopraxis Innovations.';

export const FREELANCE_STEPS: { title: string; body: string }[] = [
  { title: 'Plan', body: 'We plan the screens and the data together.' },
  {
    title: 'Build',
    body: 'I build it, testing load speed, small screens and keyboard access as I go.',
  },
  { title: 'Launch', body: 'We launch, then measure how it performs.' },
];

/** The full-time question is for recruiters, so it is left out here. */
export const FREELANCE_FAQ = CONTACT_FAQ.filter(({ question }) => !question.includes('full-time'));
