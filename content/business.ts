import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const headline: string = "Saltbush & Cleaver";
export const introduction: string = "Cut to order since 1928. Here's what's on the board this week.";
export const established: string = "1928";
export const publicEmail = "counter@saltbushandcleaver.example";
export const publicPhone: string = "+61 8 7010 0472";

// Venue, street, locality, region, postcode and country code, separated by tabs.
export const postalAddress: string = "Adelaide Central Market\t44–60 Gouger Street\tAdelaide\tSA\t5000\tAU";
export const openingSchedule: string = "Tu-Th 07:30–17:30; Fr 07:00–21:00; Sa 07:00–15:00";
const locationDetails: { directions: string; geo: { latitude: number; longitude: number } | null } = {
  directions: "On the Grote Street side, by the clock.",
  geo: { latitude: -34.9298, longitude: 138.5988 },
};

const [venue = '', street = '', locality = '', region = '', postcode = '', countryCode = ''] = postalAddress.split('\t');
const country = countryCode ? new Intl.DisplayNames('en', { type: 'region' }).of(countryCode) : '';
const mapQuery = [venue, street, [locality, region, postcode].filter(Boolean).join(' '), country].filter(Boolean).join(', ');

export const business = {
  name: config.name,
  wordmark: config.name.replace(/\s+Butchery$/i, ''),
  headline,
  established,
  introduction,
  story: "Three generations of our family have worked behind this counter. We buy whole carcasses, break them down by hand and age our beef on the bone in the window room. Our saltbush lamb comes from the South Australian rangelands.",
  email: publicEmail,
  phone: publicPhone,
  telephone: publicPhone.replace(/[^+\d]/g, ''),
  address: mapQuery ? { venue, street, locality, region, postcode, country, countryCode } : null,
  mapQuery,
  showMap: true,
  ...locationDetails,
  priceRange: '$$',
  hours: parseOpeningHours(openingSchedule),
  enquiries: {
    introduction: 'Ask about barbecue packs, Christmas preorders, larger quantities or a cut for your recipe.',
  },
};
