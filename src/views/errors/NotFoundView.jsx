import { Link } from 'react-router-dom';
import PageHeader from '../../components/page-bands/PageHeader';
import { useSEO } from '../../hooks/seo/useSEO';

export const metadata = {
  title: 'Page Not Found | Ironside Developments',
  description: 'There is no page at this address. Start from the home page or call 713-701-9015.',
  robots: 'noindex',
};

export default function NotFoundView() {
  useSEO(metadata);

  return (
    <PageHeader title="There is no page here" intro="The link may be old or mistyped.">
      <Link to="/" className="btn btn-ink">
        Go to the Home Page
      </Link>
    </PageHeader>
  );
}
