import { Metadata } from 'next';
import LinksClientPage from './LinksClientPage';

export const metadata: Metadata = {
  title: 'Links | Harshit Yadav',
  description: 'Connect with Harshit Yadav - Software Developer, Content Creator, and Entrepreneur.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function LinksPage() {
  return <LinksClientPage />;
}
