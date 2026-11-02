/**
 * Single editable source of truth for the invitation.
 * Event dates, the venue name and the copy come from the supplied
 * storytelling art-direction boards. Replace with final details as needed;
 * mapsUrl and rsvpUrl stay null until real links exist (buttons hide when null).
 */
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
  saveTheDate: '15th & 16th December',
  venue: { name: 'Sri Krishna Temple', address: 'Temple Road, Kerala' },
  mapsUrl: null,
  events: [
    { title: 'Sangeet', icon: 'sangeet', date: '15th December', time: 'Evening' },
    { title: 'Wedding', icon: 'wedding', date: '16th December', time: 'Morning' },
    { title: 'Reception', icon: 'reception', date: '16th December', time: 'Evening' },
  ],
  rsvpUrl: null,
};
