import type { ExperienceItem } from '@/types';

/** Professional experience, newest first. Used by the About timeline (`summary`) and the CV (`highlights`). */
export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Noviindus Technologies',
    role: 'Frontend Developer',
    location: 'Kozhikode',
    period: 'DEC 2025 — NOW',
    summary:
      'Building modern web apps with Next.js and Tailwind CSS — performant, scalable frontends for client projects.',
    highlights: [
      {
        text: 'Built the frontend of Ealzo, a doctor-appointment platform: patient portal, hospital admin dashboard, doctor panel and landing page.',
        project: 'ealzo',
      },
      {
        text: 'Built the landing page, card dashboard and public profiles of Tiebiss, an NFC and QR digital business card platform.',
        project: 'tiebiss',
      },
      { text: 'Work mainly with Next.js and Tailwind CSS on client projects.' },
    ],
  },
  {
    company: 'Neopraxis Innovations',
    role: 'Software Developer',
    location: 'Wayanad',
    period: 'MAR 2024 — OCT 2025',
    summary:
      'Delivered the BigCommerce B2B storefront for Nextbase on a headless React architecture, built its bundle builder and connected professional home fitting to RS Connect, Fetchify and DVLA.',
    summaryShort:
      'Delivered the BigCommerce B2B storefront for Nextbase on a headless React architecture, built its bundle builder and connected home fitting to RS Connect, Fetchify and DVLA.',
    highlights: [
      {
        text: 'Delivered the BigCommerce B2B Edition storefront for Nextbase, customising the Cornerstone theme.',
        project: 'nextbase',
      },
      {
        text: 'Moved key journeys onto a headless React layer powered by Storefront APIs and fixed micro-frontend integration issues.',
      },
      {
        text: 'Built a bundle builder that helps shoppers find the accessories that suit their dash cam.',
      },
      {
        text: 'Built professional home fitting into the store, connecting DVLA vehicle lookup, Fetchify address lookup and RS Connect job assignment.',
      },
    ],
  },
  {
    company: 'Synnefo Solutions',
    role: 'Python / Django Intern',
    location: 'Kochi',
    period: 'AUG 2023 — JAN 2024',
    summary:
      'Contributed to eCommerce web apps with Python, Django and REST APIs; worked with MySQL and tightened debugging and testing.',
    highlights: [
      { text: 'Contributed to eCommerce web apps with Python, Django, REST APIs and MySQL.' },
    ],
  },
  {
    company: 'Regional Technologies',
    role: 'Trainee',
    location: 'Kozhikode',
    period: 'DEC 2022 — JAN 2023',
    summary: 'Built a posture-recognition yoga coaching system with Android and web interfaces.',
    highlights: [
      {
        text: 'Built a yoga coaching system: Flask and MySQL web panels, a Java Android app and camera-based pose correction with MediaPipe.',
      },
    ],
  },
];
