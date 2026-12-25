import { Language } from '../types';

// Exact YouTube video links specified for SMART MORNING assembly items

export const FIXED_YOUTUBE_LINKS = {
  nationalAnthem: 'https://youtu.be/HtMF973tXIY',
  stateAnthem: 'https://youtu.be/CEy4IHgAdt8',
  pasaydan: 'https://youtu.be/DQTKecWB9OM',
} as const;

// Day index: 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
// Marathi day-wise school prayer links (user-provided)
export const DAY_WISE_PRAYER_LINKS: Record<number, string> = {
  0: 'https://youtu.be/rYvZWhRD1co', // Fallback to Mon prayer on Sunday
  1: 'https://youtu.be/rYvZWhRD1co', // Mon
  2: 'https://youtu.be/3EnLaJKhO2A', // Tue
  3: 'https://youtu.be/n0VSrRe-yY8', // Wed
  4: 'https://youtu.be/z_CX8hONItU', // Thu
  5: 'https://youtu.be/9-TFKt-jy8c', // Fri
  6: 'https://youtu.be/HColmWSHL9U', // Sat
};

// Marathi day-wise group song links (user-provided)
export const DAY_WISE_GROUP_SONG_LINKS: Record<number, string> = {
  0: 'https://youtu.be/9EmO_Iy1nTo', // Fallback to Mon group song on Sunday
  1: 'https://youtu.be/9EmO_Iy1nTo', // Mon
  2: 'https://youtu.be/9swBLJLT2pw', // Tue
  3: 'https://youtu.be/dc316czEdqo', // Wed
  4: 'https://youtu.be/9swBLJLT2pw', // Thu
  5: 'https://youtu.be/xcmJ2OSBoa0', // Fri
  6: 'https://youtu.be/tKFRHdkKNPo', // Sat
};

// Strict Language-Based Prayer YouTube Links (mr / hi / en)
// mr -> User's day-wise Marathi school prayers
// hi -> "Itni Shakti Hamein Dena Data" (Hindi school prayer)
// en -> "Thank You God" (English morning school prayer)
export const PRAYER_YOUTUBE_LINKS_BY_LANG: Record<Language, (dayIndex: number) => string> = {
  mr: (dayIndex) => DAY_WISE_PRAYER_LINKS[dayIndex] ?? DAY_WISE_PRAYER_LINKS[1],
  hi: () => 'https://www.youtube.com/watch?v=q-9d64c6R_0',
  en: () => 'https://www.youtube.com/watch?v=HBZvU4oy_8k',
};

export function getPrayerYoutubeLink(lang: Language, dayIndex: number): string {
  return PRAYER_YOUTUBE_LINKS_BY_LANG[lang](dayIndex);
}

// Strict Language-Based Group Song YouTube Links (mr / hi / en)
// mr -> User's day-wise Marathi group songs
// hi -> "Hum Honge Kamyaab" (Hindi inspirational group song)
// en -> "We Shall Overcome" (English inspirational group song)
export const GROUP_SONG_YOUTUBE_LINKS_BY_LANG: Record<Language, (dayIndex: number) => string> = {
  mr: (dayIndex) => DAY_WISE_GROUP_SONG_LINKS[dayIndex] ?? DAY_WISE_GROUP_SONG_LINKS[1],
  hi: () => 'https://www.youtube.com/watch?v=obYDlF8KmEA',
  en: () => 'https://www.youtube.com/watch?v=fKC4pTv-FfA',
};

export function getGroupSongYoutubeLink(lang: Language, dayIndex: number): string {
  return GROUP_SONG_YOUTUBE_LINKS_BY_LANG[lang](dayIndex);
}
