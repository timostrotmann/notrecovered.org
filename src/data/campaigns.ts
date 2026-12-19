type Protest = {
  date: string; // Local event date in YYYY-MM-DD format
  location: string;
  title: string;
  summary: string;
  source: string;
  url: string;
};

export const protests: Protest[] = [
  {
    date: '2026-12-18',
    location: 'United States (online)',
    title: 'MEAction invites people to share holiday pacing stories',
    summary: 'Share a short post about navigating the holidays with ME/CFS or Long COVID as part of Pace to the Capitol, ahead of the May 12, 2027 demonstration in Washington, D.C.',
    source: '#MEAction',
    url: 'https://www.meaction.net/post/how-do-you-pace-through-the-holidays',
  },
  {
    date: '2026-12-04',
    location: 'Canada (online)',
    title: 'Petition calls for dedicated ME/CFS research funding in Canada',
    summary: 'The petition asks for at least CAD $30 million a year for ME/CFS research and related work, including clinical trials, national data collection and clinician education. Canadian citizens and residents can sign until April 3, 2027.',
    source: 'House of Commons of Canada',
    url: 'https://www.ourcommons.ca/petitions/en/Petition/Details?Petition=e-8004',
  },
  {
    date: '2026-12-17',
    location: 'Vienna, Austria',
    title: 'Candlelight rally backs ME/CFS petition',
    summary: 'MUT called a rally outside Austria’s Ministry of Social Affairs to present a petition to State Secretary for Health Ulrike Königsberger-Ludwig. More than 36,000 people signed the call for a hardship fund and fairer care assessments.',
    source: 'MeinBezirk (German)',
    url: 'https://www.meinbezirk.at/wien/c-lokales/initiative-uebergibt-petition-an-staatssekretaerin-koenigsberger-ludwig_a9075826',
  },
  {
    date: '2026-08-08',
    location: 'Hamburg, Germany',
    title: 'Patients lie down outside Hamburg’s university hospital',
    summary: 'People with ME/CFS and Long Covid called for better medical care outside the University Medical Center Hamburg-Eppendorf. Organisers said around 150 people joined the protest.',
    source: 'NDR (German)',
    url: 'https://www.ndr.de/nachrichten/hamburg/long-covid-und-me-cfs-betroffene-demonstrieren-in-hamburg,demonstration-226.html',
  },
  {
    date: '2025-11-30',
    location: 'The Hague, Netherlands',
    title: 'Het PAIS Protest calls for long-term research funding',
    summary: 'Niet Hersteld brought people together on the Malieveld and online to demand recognition, better care and sustained research funding for post-acute infection syndromes, including ME/CFS.',
    source: 'Niet Hersteld (Dutch)',
    url: 'https://www.hetpaisprotest.nl/hetpaisprotest',
  },
  {
    date: '2025-05-10',
    location: 'Berlin, Germany',
    title: '#LiegendDemo brings the protest to people at home',
    summary: 'Demonstrators lay down on Washingtonplatz to draw attention to life with ME/CFS. Livestreams and video calls connected people who were bedbound with protesters in Berlin and other German cities.',
    source: '#LiegendDemo (German)',
    url: 'https://liegenddemo.de/',
  },
  {
    date: '2023-07-04',
    location: 'Berlin, Germany',
    title: 'Empty wheelchairs outside the German parliament',
    summary: 'Nicht Genesen placed portraits on wheelchairs and walking aids outside the Reichstag to represent people too ill to attend the protest in person.',
    source: 'Nicht Genesen (German)',
    url: 'https://nichtgenesen.org/news/',
  },
];
