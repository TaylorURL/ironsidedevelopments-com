import { company, indexable } from '../../constants/companies/CompanyConstants.js';

/**
 * The head of one page as data, so the build and the browser write the same tags.
 *
 * @param {{ title: string, description: string, path?: string, robots?: string }} metadata
 * @param {object[]} [jsonLd] Structured data blocks for the page.
 */
export function headTags(metadata, jsonLd = []) {
  const { title, description, path, robots } = metadata;
  const canonical = path ? `${company.url}${path}` : null;
  const image = `${company.url}/brand/og.jpg`;
  return {
    title,
    canonical,
    jsonLd,
    meta: [
      ['name', 'description', description],
      ['name', 'robots', indexable ? robots || 'index, follow' : 'noindex, nofollow'],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', canonical || company.url],
      ['property', 'og:type', 'website'],
      ['property', 'og:site_name', company.name],
      ['property', 'og:image', image],
      ['name', 'twitter:card', 'summary_large_image'],
    ],
  };
}
