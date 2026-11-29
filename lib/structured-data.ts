import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address, geo, telephone } = business;
  const openingHours = business.hours.flatMap(entry => entry.opens && entry.closes ? [{
    '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${entry.day}`,
    opens: entry.opens, closes: entry.closes,
  }] : []);
  return {
    '@context': 'https://schema.org', '@type': 'Store',
    name: business.name, description: site.description || business.introduction,
    email: business.email, priceRange: business.priceRange,
    ...(telephone ? { telephone } : {}),
    ...(address ? { address: {
      '@type': 'PostalAddress',
      ...(address.venue ? { name: address.venue } : {}),
      ...(address.street ? { streetAddress: address.street } : {}),
      ...(address.locality ? { addressLocality: address.locality } : {}),
      ...(address.region ? { addressRegion: address.region } : {}),
      ...(address.postcode ? { postalCode: address.postcode } : {}),
      ...(address.countryCode ? { addressCountry: address.countryCode } : {}),
    } } : {}),
    ...(address && geo ? { geo: { '@type': 'GeoCoordinates', ...geo } } : {}),
    ...(openingHours.length ? { openingHoursSpecification: openingHours } : {}),
    ...(url ? { url } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
