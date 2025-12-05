import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Goodhealth',

  openGraph: {
    title: 'About Us',
    description:
      'Goodhealth',
    images: [
      {
        url: '',
        width: 1200,
        height: 630,
        alt: 'About Goodhealth',
      },
    ],
  },

  twitter: {
    title: 'About Us',
    description:
      'Goodhealth',
    images: [
      {
        url: '/image/about-us/mission.webp',
        width: 1200,
        height: 630,
        alt: 'About Goodhealth',
      },
    ],
  },
};

import BlogContent from './BlogContent';
export default function Blogpage() {
  return <BlogContent />;
}
