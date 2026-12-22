import { company } from '../../constants/companies/CompanyConstants.js';
import { services } from '../../constants/services/ServiceConstants.js';

const businessId = `${company.url}/#business`;

/** The business as search engines read it. Every field repeats a fact the pages show. */
export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': businessId,
  name: company.name,
  legalName: company.legalName,
  url: company.url,
  telephone: `+1-${company.phone}`,
  email: company.email,
  image: `${company.url}/brand/og.jpg`,
  logo: `${company.url}/icon-512.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.state,
    postalCode: company.address.zip,
    addressCountry: 'US',
  },
  areaServed: company.counties.map((county) => ({
    '@type': 'AdministrativeArea',
    name: `${county} County, Texas`,
  })),
  sameAs: Object.values(company.social),
  makesOffer: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: service.name, description: service.summary },
  })),
};

/** Question and answer pairs, as shown on the page. */
export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

/** The trail for a page one step below home. */
export const breadcrumbSchema = (name, path) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.url}/` },
    { '@type': 'ListItem', position: 2, name, item: `${company.url}${path}` },
  ],
});
