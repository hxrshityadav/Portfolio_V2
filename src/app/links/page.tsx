import { buildRouteMetadata } from '@/config/Meta';
import { Metadata } from 'next';

import LinksClientPage from './LinksClientPage';

export const metadata: Metadata = {
  ...buildRouteMetadata({
    pathname: '/links',
    title: 'Links',
    description:
      'Connect with Harshit Yadav, a software developer and content creator.',
    index: false,
  }),
  title: { absolute: 'Links | Harshit Yadav' },
};

export default function LinksPage() {
  return <LinksClientPage />;
}
