// Seasonal skin for event pages — swap `CURRENT_SEASON` to re-theme
// (e.g. 'christmas') without touching page components.
export const SEASONS = {
  halloween: { webs: true, embers: true, spider: true, grain: true },
  // KE Decembaa: summer-holiday Nairobi. Sunset, ocean, palms, confetti.
  decembaa: { palms: true, confetti: true, sun: true, grain: false, className: 'hive-decembaa' },
  none: { webs: false, embers: false, spider: false, grain: false },
};

export const CURRENT_SEASON = 'halloween';

export const season = SEASONS[CURRENT_SEASON] || SEASONS.none;
export const getSeason = (key) => SEASONS[key] || season;
