export type ChannelCategory = 'all' | 'talk' | 'projects' | 'voice';

export interface ServerChannel {
  id: string;
  index: string;
  name: string;
  typeLabel: string;
  accessLabel: string;
  category: Exclude<ChannelCategory, 'all'>;
  description: string;
}

export interface WeeklyEvent {
  id: string;
  dayTime: string;
  title: string;
  format: string;
  description: string;
}

export interface ServerRule {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string;
}

export const DISCORD_INVITE_URL = 'https://dc.gg/community79';
export const DISCORD_INVITE_DISPLAY = 'dc.gg/community79';

export const SERVER_HIGHLIGHTS = [
  {
    value: '24/7',
    label: 'Aktywne kanały tekstowe i pokoje głosowe',
  },
  {
    value: '14',
    label: 'Uporządkowanych stref tematycznych',
  },
  {
    value: '3x / tydz.',
    label: 'Zaplanowane spotkania i wspólne sesje',
  },
  {
    value: '0 zł',
    label: 'Bezpłatny dostęp przez dc.gg/community79',
  },
] as const;

export const SERVER_CHANNELS: ServerChannel[] = [
  {
    id: 'general',
    index: '01.',
    name: '#ogólny',
    typeLabel: 'Kanał tekstowy',
    accessLabel: 'Otwarty po wejściu',
    category: 'talk',
    description:
      'Główny pokój powitalny i codzienne rozmowy na bieżące tematy ze świata technologii, kultury i internetu.',
  },
  {
    id: 'projects',
    index: '02.',
    name: '#projekty-i-kod',
    typeLabel: 'Kanał tekstowy',
    accessLabel: 'Wątki dyskusyjne',
    category: 'projects',
    description:
      'Prezentacja własnych aplikacji, stron wdrożonych na Vercel, przegląd repozytoriów oraz konkretne wsparcie techniczne.',
  },
  {
    id: 'design',
    index: '03.',
    name: '#design-i-ui',
    typeLabel: 'Kanał tekstowy',
    accessLabel: 'Krytyka i inspiracje',
    category: 'projects',
    description:
      'Konstruktywna ocena makiet, typografii i interfejsów przed publikacją projektu.',
  },
  {
    id: 'gaming',
    index: '04.',
    name: '#strefa-gier',
    typeLabel: 'Kanał tekstowy',
    accessLabel: 'Szukanie składu',
    category: 'talk',
    description:
      'Umawianie wspólnych rozgrywek wieczorami, wymiana konfiguracji i dyskusje o nowych premierach.',
  },
  {
    id: 'voice-lounge',
    index: '05.',
    name: 'Salon Głosowy',
    typeLabel: 'Kanał głosowy',
    accessLabel: 'Bez limitu miejsc',
    category: 'voice',
    description:
      'Otwarty pokój do swobodnych rozmów wieczornych, wspólnej pracy w tle lub szybkiego poznania nowych osób.',
  },
  {
    id: 'voice-focus',
    index: '06.',
    name: 'Pokój Pracy & Audio',
    typeLabel: 'Kanał głosowy',
    accessLabel: 'Limit 8 osób',
    category: 'voice',
    description:
      'Spokojniejsza strefa do wspólnego kodowania, udostępniania ekranu przy debugowaniu oraz słuchania muzyki.',
  },
];

export const WEEKLY_EVENTS: WeeklyEvent[] = [
  {
    id: 'wednesday-review',
    dayTime: 'Środa · 20:00 CET',
    title: 'Przegląd projektów i wdrożeń',
    format: 'Kanał głosowy + udostępnianie ekranu',
    description:
      'Pokaż swoją stronę, aplikację lub prototyp i zbierz rzeczowy feedback od innych członków przed premierą.',
  },
  {
    id: 'friday-talks',
    dayTime: 'Piątek · 21:00 CET',
    title: 'Wieczorne rozmowy bez agendy',
    format: 'Salon Głosowy',
    description:
      'Luźne podsumowanie tygodnia, rozmowy o nowościach branżowych i integracja dla osób dołączających po raz pierwszy.',
  },
  {
    id: 'sunday-play',
    dayTime: 'Niedziela · 19:00 CET',
    title: 'Wspólne sesje multiplayer',
    format: 'Strefa Gier · Pokoje zespołowe',
    description:
      'Zorganizowane rozgrywki drużynowe wybierane w ankiecie na kanale #strefa-gier w piątkowe popołudnie.',
  },
];

export const SERVER_RULES: ServerRule[] = [
  {
    id: 'respect',
    index: '01.',
    title: 'Szacunek w każdej dyskusji',
    summary: 'Krytykujemy argumenty i rozwiązania, nigdy rozmówców.',
    details:
      'W Community 79 dbamy o spokojną atmosferę. Wyzwiska, zaczepki personalne oraz toksyczne zachowania skutkują natychmiastową blokadą dostępu.',
  },
  {
    id: 'channels',
    index: '02.',
    title: 'Właściwe kanały i brak spamu',
    summary: 'Trzymajmy porządek w wątkach, aby łatwo wracać do odpowiedzi.',
    details:
      'Pytania o kod kieruj na #projekty-i-kod, a luźne rozmowy prowadź na #ogólny. Unikaj masowego oznaczania ról oraz powtarzania tych samych wiadomości.',
  },
  {
    id: 'no-ads',
    index: '03.',
    title: 'Zero niechcianej reklamy',
    summary: 'Zakaz rozsyłania zaproszeń na inne serwery i linków afiliacyjnych.',
    details:
      'Własne projekty i portfolio pokazujemy w wyznaczonych wątkach, gdy wnoszą wartość dla społeczności. Spam w wiadomościach prywatnych powoduje trwałe wykluczenie.',
  },
  {
    id: 'safety',
    index: '04.',
    title: 'Bezpieczne treści i prywatność',
    summary: 'Publikujemy wyłącznie materiały bezpieczne do przeglądania w pracy.',
    details:
      'Nie udostępniaj cudzych danych osobowych, niezweryfikowanych plików wykonywalnych ani treści NSFW na żadnym z kanałów serwera.',
  },
];
