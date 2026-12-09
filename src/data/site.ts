import { PUBLIC_CONTACT_EMAIL, PUBLIC_INQUIRY_ENDPOINT } from 'astro:env/client';
import { sitePath } from '../utils/urls';

export const site = {
  name: 'Art Lounge',
  description: 'An independent platform for contemporary art, shared inquiry, and creative encounters.',
  socialImage: sitePath('/social.png'),
  socialImageAlt: 'Art Lounge wordmark beside a black woven form on an orange field.',
  navigation: [
    { label: 'Projects', href: '/projects/' },
    { label: 'What’s On', href: '/events/' },
    { label: 'About', href: '/about/' },
    { label: 'Collaborate', href: '/collaborate/' },
  ],
  contact: {
    email: PUBLIC_CONTACT_EMAIL?.trim(),
    endpoint: PUBLIC_INQUIRY_ENDPOINT?.trim(),
  },
};
