// White-label config: change this one file to rebrand the demo for a new studio.
export type Discipline = 'ref' | 'cf' | 'mob'
export type Intensity = 'low' | 'high'
export type Tier = 'drop' | 'pack' | 'mon' | 'ann'
export type Mix = 'ref' | 'cf' | 'hybrid'

export interface ClassTemplate {
  time: string
  dur: number
  title: string
  disc: Discipline
  intensity: Intensity
  coach: string
  room: string
  cap: number
  weekdaysOnly?: boolean
}

export const siteConfig = {
  studio: {
    name: 'ATELIER FORGE',
    legalName: 'Atelier Forge GmbH',
    tagline: 'Reformer · CrossFit · Zürich',
    city: 'Zürich',
    district: 'Seefeld',
    street: 'Seefeldstrasse 128',
    zip: '8008',
    country: 'Switzerland',
    uid: 'CHE-123.456.789',
    email: 'hello@atelierforge.ch',
    closesAt: '21:30',
    hours: { weekdays: '06:15–21:30', weekends: '08:00–18:00' },
  },
  contact: {
    phoneDisplay: '+41 44 500 12 34',
    phoneHref: 'tel:+41445001234',
    whatsapp: '41445001234',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=47.3555,8.5560',
  },
  // CHF | € | £ and the matching number locale
  currency: { symbol: 'CHF', locale: 'de-CH' },
  trialPrice: 29,
  showCredit: true,
  creditText: 'Demo crafted by Hasin Ishruq',
  creditUrl: 'https://github.com/ishruq1317',
  coaches: [
    { id: 'elena', name: 'Elena Vogt', img: 'coach-elena', ratio: '4 / 5' },
    { id: 'julian', name: 'Julian Keller', img: 'coach-julian', ratio: '3 / 4' },
    { id: 'sofia', name: 'Sofia Moretti', img: 'coach-sofia', ratio: '2 / 3' },
  ],
  classes: [
    { time: '06:30', dur: 60, title: 'Forge WOD', disc: 'cf', intensity: 'high', coach: 'Julian Keller', room: 'Forge Floor', cap: 14, weekdaysOnly: true },
    { time: '07:00', dur: 50, title: 'Reformer Foundations', disc: 'ref', intensity: 'low', coach: 'Elena Vogt', room: 'Atelier Loft', cap: 10 },
    { time: '07:30', dur: 50, title: 'Reformer Sculpt', disc: 'ref', intensity: 'low', coach: 'Elena Vogt', room: 'Atelier Loft', cap: 10 },
    { time: '09:15', dur: 45, title: 'Mobility Flow & Breath', disc: 'mob', intensity: 'low', coach: 'Sofia Moretti', room: 'Atelier Loft', cap: 12 },
    { time: '12:15', dur: 45, title: 'Lunch Metcon', disc: 'cf', intensity: 'high', coach: 'Julian Keller', room: 'Forge Floor', cap: 14, weekdaysOnly: true },
    { time: '17:30', dur: 75, title: 'Olympic Lifting Lab', disc: 'cf', intensity: 'high', coach: 'Julian Keller', room: 'Forge Floor', cap: 10, weekdaysOnly: true },
    { time: '18:15', dur: 50, title: 'Reformer Burn', disc: 'ref', intensity: 'low', coach: 'Elena Vogt', room: 'Atelier Loft', cap: 10 },
    { time: '19:00', dur: 60, title: 'Strength & Mobility', disc: 'mob', intensity: 'low', coach: 'Sofia Moretti', room: 'Atelier Loft', cap: 12 },
    { time: '19:30', dur: 60, title: 'Hybrid Forge Conditioning', disc: 'cf', intensity: 'high', coach: 'Julian Keller', room: 'Forge Floor', cap: 14 },
    { time: '20:15', dur: 50, title: 'Recovery Reformer', disc: 'ref', intensity: 'low', coach: 'Sofia Moretti', room: 'Atelier Loft', cap: 10, weekdaysOnly: true },
  ] satisfies ClassTemplate[],
  // per class for drop-in & pack, per month for memberships
  pricing: {
    ref: { drop: 42, pack: 38, mon: 289, ann: 245 },
    cf: { drop: 35, pack: 30, mon: 219, ann: 186 },
    hybrid: { drop: 39, pack: 34, mon: 329, ann: 279 },
  } satisfies Record<Mix, Record<Tier, number>>,
  benefits: { insuranceMaxYear: 400, insuranceShare: 0.5, corporateYear: 300 },
} as const

export const money = (n: number) => `${siteConfig.currency.symbol} ${Math.round(n).toLocaleString(siteConfig.currency.locale)}`
