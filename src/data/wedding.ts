/** Editable invitation details. Dates, venue and RSVP await confirmation. */
export type EventIcon = 'sangeet' | 'wedding' | 'reception';

export interface WeddingEvent {
  title: string;
  icon: EventIcon;
  date: string;
  time: string;
}

export interface WeddingData {
  couple: { groom: string; bride: string };
  saveTheDate: string;
  venue: { name: string; address: string } | null;
  mapsUrl: string | null;
  events: WeddingEvent[];
  rsvpUrl: string | null;
}

export const wedding: WeddingData = {
  couple: { groom: 'Vineeth', bride: 'Harshitha' },
  saveTheDate: '16 · 12 · 2026',
  venue: {
    name: 'Aikyam Convention',
    address: 'Rajahmundry',
  },
  mapsUrl: 'https://maps.app.goo.gl/hci1t8tCcMgM18rM7',
  events: [
    { title: 'Bridegroom Ceremony', icon: 'sangeet', date: '13.12.2026 — Sunday', time: '08:08 AM' },
    { title: 'Sangeet', icon: 'sangeet', date: '15.12.2026 — Tuesday evening', time: '' },
    { title: 'Wedding Ceremony', icon: 'wedding', date: '16.12.2026 — Wednesday night', time: '07:13 PM' },
  ],
  rsvpUrl: null,
};
