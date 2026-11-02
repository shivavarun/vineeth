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
  saveTheDate: 'Date to be announced',
  venue: null,
  mapsUrl: null,
  events: [
    { title: 'Sangeet', icon: 'sangeet', date: 'To be announced', time: '' },
    { title: 'Wedding', icon: 'wedding', date: 'To be announced', time: '' },
    { title: 'Reception', icon: 'reception', date: 'To be announced', time: '' },
  ],
  rsvpUrl: null,
};
