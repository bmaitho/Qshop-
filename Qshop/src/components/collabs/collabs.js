// UniHive collaborations with other organisers. Each entry is a page at
// /collabs/<slug>. Only sourced facts go here (organisers' own pages);
// UniHive's role is as confirmed by the CEO. Media lives in public/collabs/.
const TD = '/collabs/till-dawn';
const CF = '/collabs/cultur-fm';
const SR = '/collabs/red-bull-scramboo';

export const COLLABS = {
  'till-dawn': {
    slug: 'till-dawn',
    eventPath: '/events/till-dawn-2',
    name: 'TILL DAWN 2.0',
    kicker: 'MCM × METANOIA × UniHive',
    tagline: 'Music, energy, chaos — and the city going till dawn.',
    startsAt: '2026-12-05T12:00:00+03:00',
    endsAt: '2026-12-06T03:00:00+03:00',
    chips: ['Sat 5 Dec', '12PM – 3AM', 'Skate City, Parklands'],
    role: 'UniHive is partnering with MCM and METANOIA to bring TILL DAWN 2.0 to the Hive.',
    hero: { src: `${TD}/poster.webp`, alt: 'TILL DAWN 2.0 poster' },
    cta: { label: 'Get tickets on Passly', href: 'https://www.passly.co.ke/events/15ra0k7zx8djmt1xsdg2' },
    ctaNote: 'Tickets from KSh 1,250 to 4,000, sold by the organiser on Passly. All sales final.',
    facts: [
      ['When', 'Saturday 5 December 2026, 12PM until 3AM'],
      ['Where', 'Skate City, Diamond Plaza, Parklands, Nairobi'],
      ['Tickets', 'KSh 1,250 – 4,000 on Passly (organiser: MCM)'],
      ['Entry', 'ID may be checked at the door; alcohol only for those legally allowed to drink'],
    ],
    feature: {
      kicker: 'On the night',
      title: 'Faces of Till Dawn',
      body: 'A runway model competition with cash prizes: KSh 50,000 for first, 25,000 for second and 10,000 for third.',
      img: `${TD}/faces-of-till-dawn.webp`,
    },
    // From MCM's own event-schedule and set-times posters.
    timetable: [
      ['12:00 PM', 'Gates open'],
      ['1:30 – 2:30 PM', 'Vendor pop-up'],
      ['2:30 – 5:30 PM', 'Modelling'],
      ['3:40 – 3:50 PM', 'Model program'],
      ['6:00 PM – 3:00 AM', 'After party'],
    ],
    lineup: [
      ['6 – 7 PM', 'Jaynacy'],
      ['7 – 7:30 PM', 'DJ Syd'],
      ['7:30 – 8 PM', 'Kash'],
      ['8 – 9 PM', 'Calvin the Curator'],
      ['9 – 10 PM', 'Cagirae'],
      ['10 – 11 PM', 'DJ Godi'],
      ['11 PM – 12 AM', 'Mr. Tee'],
      ['12 – 1 AM', 'Kahush'],
      ['1 – 2 AM', 'Zanela'],
      ['2 – 3 AM', 'Mumelo'],
    ],
    alsoOn: ['MC Nate', 'Piccasso & Fringe'],
    openers: ['Marie', 'Joyce', 'Alma', 'Nina', 'Precious', 'AJ', 'Keshari', 'Arriana', 'Kiptum', 'Chadya', 'Kigen', 'Iman', 'Zahra'],
    gallery: [
      { src: `${TD}/poster.webp`, caption: 'TILL DAWN 2.0' },
      { src: `${TD}/x-atelier-alliance.webp`, caption: 'TILL DAWN 2.0 × Atelier Alliance' },
      { src: `${TD}/lineup/set-times.webp`, caption: 'Set times' },
      { src: `${TD}/lineup/schedule.webp`, caption: 'Event schedule' },
      { src: `${TD}/faces-of-till-dawn.webp`, caption: 'Faces of Till Dawn' },
      { src: `${TD}/faces-contestants.webp`, caption: 'Faces of Till Dawn — the models' },
    ],
    partners: [
      { name: 'UniHive Entertainment', links: [['Instagram', 'https://www.instagram.com/unihive.entertainment/'], ['TikTok', 'https://www.tiktok.com/@unihive.entertainment']] },
      { name: 'MCM', links: [['Instagram', 'https://www.instagram.com/mcmlive.26/'], ['TikTok', 'https://www.tiktok.com/@mcm.26']] },
      { name: 'METANOIA', links: [['Instagram', 'https://www.instagram.com/metanoiake/'], ['TikTok', 'https://www.tiktok.com/@metanoiake']] },
    ],
    credit: 'Posters: MCM.',
    homeSlide: { kicker: 'Sat 5 Dec · Skate City', title: 'Till Dawn 2.0', body: 'MCM × METANOIA × UniHive. Music, a runway model competition with cash prizes, and the city going till dawn.' },
  },

  'red-bull-scramboo': {
    slug: 'red-bull-scramboo',
    name: 'RED BULL SCRAMBOO',
    kicker: 'Red Bull',
    kicker2: 'UniHive was there',
    tagline: 'Home-made bikes, wild costumes and a downhill race through Uhuru Park.',
    startsAt: '2026-11-28T11:00:00+03:00',
    endsAt: '2026-11-28T20:00:00+03:00',
    chips: ['Sat 28 Nov 2026', 'Uhuru Park, Nairobi'],
    role: 'UniHive was invited by Red Bull and in the crowd for the third edition of Red Bull Scramboo.',
    hero: { src: `${SR}/recap.webp`, video: `${SR}/recap.mp4`, alt: 'Red Bull Scramboo 2026 recap by UniHive Entertainment' },
    gallery: [
      { src: `${SR}/p-01.webp` },
      { src: `${SR}/v-01.webp`, video: `${SR}/v-01.mp4` },
      { src: `${SR}/p-02.webp` },
      { src: `${SR}/p-03.webp` },
      { src: `${SR}/v-03.webp`, video: `${SR}/v-03.mp4` },
      { src: `${SR}/p-04.webp` },
      { src: `${SR}/p-05.webp` },
      { src: `${SR}/v-02.webp`, video: `${SR}/v-02.mp4` },
      { src: `${SR}/p-06.webp` },
      { src: `${SR}/p-07.webp` },
      { src: `${SR}/v-04.webp`, video: `${SR}/v-04.mp4` },
      { src: `${SR}/p-08.webp` },
      { src: `${SR}/p-09.webp` },
      { src: `${SR}/v-05.webp`, video: `${SR}/v-05.mp4` },
      { src: `${SR}/p-10.webp` },
      { src: `${SR}/p-11.webp` },
      { src: `${SR}/v-06.webp`, video: `${SR}/v-06.mp4` },
      { src: `${SR}/p-12.webp` },
      { src: `${SR}/p-13.webp` },
      { src: `${SR}/p-14.webp` },
      { src: `${SR}/p-15.webp` },
      { src: `${SR}/p-16.webp` },
    ],
    credit: 'Photos and video: UniHive media team.',
    cta: { label: 'Red Bull Scramboo', href: 'https://www.redbull.com/ke-en/events/red-bull-scramboo' },
    ctaNote: 'Teams of three build an unconventional bike around a theme, open with a skit in costume, then race it down an obstacle course. Judges score creativity, performance and costumes.',
    facts: [
      ['Winners', 'Flying Dutch (Enock Wekesa, Swaib Musa, David Knight)'],
      ['2nd / 3rd', 'Bike Cheque · Podcast on Wheels'],
      ['Fastest run', 'Sch-Corpion, 58.7 seconds'],
      ['Judges', 'Mammito, Njugush, Julius Wololo and 10-time BMX champion Mattias Dandois'],
      ['Prize', 'A trip to a Red Bull event in South Africa in 2027'],
    ],
    sources: [['Citizen Digital', 'https://citizen.digital/article/flying-dutch-crowned-red-bull-scramboo-2026-champions-n394756'], ['EA Business Times', 'https://www.eabusinesstimes.com/red-bull-scramboo-kenyan-creativity-hits-two-wheels-at-uhuru-park/']],
    partners: [{ name: 'Red Bull Kenya', links: [['Red Bull Scramboo', 'https://www.redbull.com/ke-en/events/red-bull-scramboo']] }],
  },

  'cultur-fm': {
    slug: 'cultur-fm',
    name: 'CULTUR FM NAIROBI',
    kicker: 'CULTUR FM',
    kicker2: '808 Masters × UniHive',
    tagline: 'CULTUR FM came back to Nairobi — three days, three rooms, one city.',
    startsAt: '2026-11-03T17:00:00+03:00',
    endsAt: '2026-11-07T04:00:00+03:00',
    chips: ['3 – 6 Nov 2026', 'Nairobi'],
    role: 'Through our official partner 808 Masters, UniHive worked alongside CULTUR FM’s Nairobi run — promoting it and growing the crowd.',
    hero: { src: `${CF}/main-night-6nov.webp`, alt: 'CULTUR FM Nairobi poster' },
    cta: { label: 'CULTUR FM on Instagram', href: 'https://www.instagram.com/cultur.fm/' },
    ctaNote: 'CULTUR FM is a global music and culture platform; this was its second visit to Nairobi.',
    schedule: [
      { date: 'Tue 3 Nov', name: 'CULTUR FM × Nairobi Street Kitchen', line: 'Creatives and culture shapers, plus open decks for DJs', img: `${CF}/nsk-3nov.webp` },
      { date: 'Thu 5 Nov', name: 'CULTUR FM × Networks Padel Village', line: 'Bringing the culture to the court, Gigiri', img: `${CF}/padel-5nov.webp` },
      { date: 'Fri 6 Nov', name: 'CULTUR FM Nairobi — main night', line: 'Masshouse with Larizzle, Kaneda, DJ Mikky, Big Nyagz and DJ Ruffy', img: `${CF}/main-night-6nov.webp` },
    ],
    watch: [
      { title: 'Inside CULTUR FM’s Nairobi House Party', href: 'https://www.youtube.com/watch?v=XqtHRk9O6Ps', img: `${CF}/house-party-video.webp` },
      { title: '055 — CULTUR FM Nairobi live mix by Kaneda', href: 'https://www.youtube.com/watch?v=hYd8O2GV1tI', img: `${CF}/kaneda-mix.webp` },
    ],
    gallery: [
      { src: `${CF}/main-night-6nov.webp`, caption: 'Main night, 6 Nov' },
      { src: `${CF}/nsk-3nov.webp`, caption: 'Nairobi Street Kitchen, 3 Nov' },
      { src: `${CF}/open-deck-3nov.webp`, caption: 'Open Deck, 3 Nov' },
      { src: `${CF}/padel-5nov.webp`, caption: 'Networks Padel Village, 5 Nov' },
    ],
    partners: [
      { name: 'CULTUR FM', links: [['Website', 'https://cultur.fm'], ['Instagram', 'https://www.instagram.com/cultur.fm/'], ['TikTok', 'https://www.tiktok.com/@cultur.fm'], ['YouTube', 'https://www.youtube.com/@CULTURFM']] },
    ],
    credit: 'Artwork and video: CULTUR FM (@cultur.fm).',
  },
};

export const getCollab = (slug) => COLLABS[slug] || null;
const ended = (c) => Date.now() > new Date(c.endsAt).getTime();
export const upcomingCollabs = () => Object.values(COLLABS).filter((c) => !ended(c)).sort((a, b) => a.startsAt.localeCompare(b.startsAt));
export const pastCollabs = () => Object.values(COLLABS).filter(ended).sort((a, b) => b.startsAt.localeCompare(a.startsAt));
export const isEnded = ended;
