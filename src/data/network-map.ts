/**
 * Cities and corridors drawn on the network globe.
 *
 * These are EXAMPLE corridors that show what Shaheen connects: where people
 * earn and where their families live. The caption under the globe says so,
 * and points to MoneyGram's list for where the service is actually available.
 * Keep this list to corridors you serve or intend to serve; adding a city
 * (for example Baghdad) is a business and compliance decision, so it is left
 * out by default. (The hero's Arab capitals are in `capitals` below, apart
 * from this list.)
 *
 * Coordinates are city centres (WGS84, 2 decimals). `label` places the name
 * relative to the dot in screen space: n, s, e, w, ne, nw, se, sw.
 * `minor` labels are hidden on small screens, where the cluster around the
 * eastern Mediterranean is too dense to name every city legibly.
 */
import type { Localized } from './types';

export interface City {
  name: Localized;
  lon: number;
  lat: number;
  label: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
  minor?: boolean;
}

export const cities = {
  toronto: { name: { en: 'Toronto', ar: 'تورونتو' }, lon: -79.38, lat: 43.65, label: 'ne' },
  newYork: { name: { en: 'New York', ar: 'نيويورك' }, lon: -74.01, lat: 40.71, label: 'se' },
  saoPaulo: { name: { en: 'São Paulo', ar: 'ساو باولو' }, lon: -46.63, lat: -23.55, label: 'se' },
  london: { name: { en: 'London', ar: 'لندن' }, lon: -0.13, lat: 51.51, label: 'nw' },
  paris: { name: { en: 'Paris', ar: 'باريس' }, lon: 2.35, lat: 48.86, label: 'sw', minor: true },
  berlin: { name: { en: 'Berlin', ar: 'برلين' }, lon: 13.4, lat: 52.52, label: 'ne' },
  istanbul: { name: { en: 'Istanbul', ar: 'إسطنبول' }, lon: 28.98, lat: 41.01, label: 'n', minor: true },
  cairo: { name: { en: 'Cairo', ar: 'القاهرة' }, lon: 31.24, lat: 30.04, label: 'sw' },
  beirut: { name: { en: 'Beirut', ar: 'بيروت' }, lon: 35.5, lat: 33.89, label: 'nw', minor: true },
  amman: { name: { en: 'Amman', ar: 'عمّان' }, lon: 35.93, lat: 31.95, label: 'e' },
  riyadh: { name: { en: 'Riyadh', ar: 'الرياض' }, lon: 46.68, lat: 24.71, label: 's', minor: true },
  dubai: { name: { en: 'Dubai', ar: 'دبي' }, lon: 55.27, lat: 25.2, label: 'se' },
  nairobi: { name: { en: 'Nairobi', ar: 'نيروبي' }, lon: 36.82, lat: -1.29, label: 'e' },
  mumbai: { name: { en: 'Mumbai', ar: 'مومباي' }, lon: 72.88, lat: 19.08, label: 'n' },
} satisfies Record<string, City>;

export type CityKey = keyof typeof cities;

/**
 * Earner → family. Drawn in this order.
 *
 * Only pairs of cities already on the map: a new city is a business and
 * compliance claim, a new line between two existing ones is not.
 */
export const corridors: Array<[CityKey, CityKey]> = [
  ['toronto', 'amman'],
  ['newYork', 'beirut'],
  ['newYork', 'cairo'],
  ['saoPaulo', 'beirut'],
  ['london', 'cairo'],
  ['paris', 'amman'],
  ['berlin', 'istanbul'],
  ['berlin', 'beirut'],
  ['london', 'nairobi'],
  ['riyadh', 'cairo'],
  ['riyadh', 'amman'],
  ['dubai', 'amman'],
  ['dubai', 'mumbai'],
  ['dubai', 'nairobi'],
];

/**
 * The five routes the hero's falcon arrives on: each feather of the mark is
 * drawn out toward one of these cities. Only
 * cities already on the map (a new line between two of them is not a
 * coverage claim).
 */
export const heroCorridors = ['toronto', 'newYork', 'london', 'paris', 'berlin'] as const satisfies readonly CityKey[];

/**
 * The capitals the hero draws around the falcon, named in both languages: the
 * Arab capitals (Damascus, Beirut, Riyadh, Cairo, Amman, Jerusalem, Dubai,
 * Abu Dhabi, Doha), and further out North Africa's (Rabat, Algiers, Tunis),
 * Africa's (Abuja, N'Djamena, Khartoum), Europe's (Madrid, Rome, Moscow),
 * Asia's (Islamabad, New Delhi, Beijing) and the Americas' (Washington,
 * Brasília). Kept apart from `cities` on
 * purpose: the globe draws every entry of `cities`, and it stays as it is.
 * Coordinates are city centres (WGS84, 2 decimals). The hero draws them as
 * places on the map, with a line from Abu Dhabi, where the falcon lands, to
 * every one but Washington that is not within a few kilometres of it; it
 * claims nothing about where the service works.
 */
export const capitals = {
  damascus: { name: { en: 'Damascus', ar: 'دمشق' }, lon: 36.29, lat: 33.51 },
  beirut: { name: { en: 'Beirut', ar: 'بيروت' }, lon: 35.5, lat: 33.89 },
  amman: { name: { en: 'Amman', ar: 'عمّان' }, lon: 35.93, lat: 31.95 },
  jerusalem: { name: { en: 'Jerusalem', ar: 'القدس' }, lon: 35.22, lat: 31.77 },
  cairo: { name: { en: 'Cairo', ar: 'القاهرة' }, lon: 31.24, lat: 30.04 },
  riyadh: { name: { en: 'Riyadh', ar: 'الرياض' }, lon: 46.68, lat: 24.71 },
  doha: { name: { en: 'Doha', ar: 'الدوحة' }, lon: 51.53, lat: 25.29 },
  abuDhabi: { name: { en: 'Abu Dhabi', ar: 'أبوظبي' }, lon: 54.37, lat: 24.45 },
  dubai: { name: { en: 'Dubai', ar: 'دبي' }, lon: 55.27, lat: 25.2 },
  rabat: { name: { en: 'Rabat', ar: 'الرباط' }, lon: -6.84, lat: 34.02 },
  algiers: { name: { en: 'Algiers', ar: 'الجزائر' }, lon: 3.06, lat: 36.75 },
  tunis: { name: { en: 'Tunis', ar: 'تونس' }, lon: 10.18, lat: 36.81 },
  madrid: { name: { en: 'Madrid', ar: 'مدريد' }, lon: -3.7, lat: 40.42 },
  rome: { name: { en: 'Rome', ar: 'روما' }, lon: 12.5, lat: 41.9 },
  moscow: { name: { en: 'Moscow', ar: 'موسكو' }, lon: 37.62, lat: 55.76 },
  newDelhi: { name: { en: 'New Delhi', ar: 'نيودلهي' }, lon: 77.21, lat: 28.61 },
  beijing: { name: { en: 'Beijing', ar: 'بكين' }, lon: 116.4, lat: 39.9 },
  islamabad: { name: { en: 'Islamabad', ar: 'إسلام آباد' }, lon: 73.05, lat: 33.68 },
  abuja: { name: { en: 'Abuja', ar: 'أبوجا' }, lon: 7.49, lat: 9.06 },
  ndjamena: { name: { en: 'N’Djamena', ar: 'نجامينا' }, lon: 15.04, lat: 12.13 },
  khartoum: { name: { en: 'Khartoum', ar: 'الخرطوم' }, lon: 32.56, lat: 15.5 },
  washington: { name: { en: 'Washington', ar: 'واشنطن' }, lon: -77.04, lat: 38.91 },
  brasilia: { name: { en: 'Brasília', ar: 'برازيليا' }, lon: -47.93, lat: -15.78 },
} satisfies Record<string, { name: Localized; lon: number; lat: number }>;

export type CapitalKey = keyof typeof capitals;

/** Where the globe faces: between the Atlantic and the Gulf. */
export const globeCenter = { lon: 5, lat: 28 };
