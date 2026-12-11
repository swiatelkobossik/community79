import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Hash,
  MessageSquare,
  Volume2,
} from 'lucide-react';
import {
  DISCORD_INVITE_DISPLAY,
  DISCORD_INVITE_URL,
  SERVER_CHANNELS,
  SERVER_HIGHLIGHTS,
  SERVER_RULES,
  WEEKLY_EVENTS,
  type ChannelCategory,
} from './data/community';

const HERO_IMAGE = '/src/assets/images/hero_community_space_1797027880859.jpg';
const LOUNGE_IMAGE = '/src/assets/images/community_voice_lounge_1797027880291.jpg';

const FILTER_OPTIONS: { id: ChannelCategory; label: string }[] = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'talk', label: 'Rozmowy' },
  { id: 'projects', label: 'Projekty' },
  { id: 'voice', label: 'Głosowe' },
];

function DiscordMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

export default function App() {
  const [channelFilter, setChannelFilter] = useState<ChannelCategory>('all');
  const [openRuleId, setOpenRuleId] = useState<string>('respect');
  const [copiedLocation, setCopiedLocation] = useState<'hero' | 'card' | null>(null);
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [loungeImageFailed, setLoungeImageFailed] = useState(false);

  const visibleChannels =
    channelFilter === 'all'
      ? SERVER_CHANNELS
      : SERVER_CHANNELS.filter((channel) => channel.category === channelFilter);

  const handleCopyInvite = async (source: 'hero' | 'card') => {
    try {
      await navigator.clipboard.writeText(DISCORD_INVITE_URL);
      setCopiedLocation(source);
      window.setTimeout(() => {
        setCopiedLocation((current) => (current === source ? null : current));
      }, 2200);
    } catch {
      const input = document.createElement('input');
      input.value = DISCORD_INVITE_URL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLocation(source);
      window.setTimeout(() => {
        setCopiedLocation((current) => (current === source ? null : current));
      }, 2200);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-black text-[#EDEDED]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#262626] bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
          >
            Community 79
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            aria-label="Nawigacja główna"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1A1]"
          >
            <a
              href="#o-serwerze"
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              O serwerze
            </a>
            <a
              href="#kanaly"
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Kanały
            </a>
            <a
              href="#wydarzenia"
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Wydarzenia
            </a>
            <a
              href="#zasady"
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Zasady
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="shrink-0">
            <a
              href={DISCORD_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-black hover:bg-[#E5E5E5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <DiscordMark className="w-4 h-4" />
              <span>Dołącz na Discord</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] border-x border-[#262626]">
        {/* Hero Split */}
        <section
          id="o-serwerze"
          className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-[#262626]"
        >
          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-10 vercel-grid-surface">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#888888]">
                <span>Społeczność Discord</span>
                <span aria-hidden="true">·</span>
                <span>Polska</span>
                <span aria-hidden="true">·</span>
                <span>Otwarty wstęp</span>
              </div>

              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold tracking-tight leading-[1.08] text-white [text-wrap:balance]">
                Miejsce na konkretne rozmowy, projekty i granie po godzinach.
              </h1>

              <p className="max-w-xl text-[16px] leading-[1.65] text-[#A1A1A1]">
                Community 79 to uporządkowany serwer Discord dla programistów,
                projektantów, twórców oraz graczy. Wpadnij bezpośrednio przez
                link zaproszenia i sprawdź aktywne kanały.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5865F2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <DiscordMark className="w-4 h-4" />
                  <span>Dołącz: {DISCORD_INVITE_DISPLAY}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyInvite('hero')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#2E2E2E] bg-[#0A0A0A] hover:border-[#525252] px-4 py-3 text-sm font-mono text-[#EDEDED] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  {copiedLocation === 'hero' ? (
                    <>
                      <Check className="w-4 h-4 text-white" aria-hidden="true" />
                      <span>Skopiowano link</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#A1A1A1]" aria-hidden="true" />
                      <span>Kopiuj zaproszenie</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-[#737373]">
                Bezpośredni adres:{' '}
                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[#D4D4D4] underline decoration-[#404040] underline-offset-4 hover:text-white"
                >
                  https://{DISCORD_INVITE_DISPLAY}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[520px] border-t lg:border-t-0 lg:border-l border-[#262626] bg-[#0B0B0B] overflow-hidden">
            {!heroImageFailed ? (
              <img
                src={HERO_IMAGE}
                alt="Minimalistyczna przestrzeń robocza społeczności Community 79"
                referrerPolicy="no-referrer"
                onError={() => setHeroImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141414] via-[#0A0A0A] to-black p-8 text-center">
                <DiscordMark className="w-10 h-10 text-[#5865F2]" />
                <span className="font-mono text-sm text-[#D4D4D4]">
                  {DISCORD_INVITE_DISPLAY}
                </span>
              </div>
            )}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#A1A1A1]">Oficjalne zaproszenie na serwer</p>
                <p className="mt-1 font-mono text-lg sm:text-xl font-medium text-white tabular-nums">
                  {DISCORD_INVITE_DISPLAY}
                </p>
              </div>
              <a
                href={DISCORD_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-black/70 backdrop-blur-sm px-3.5 py-2 text-xs font-medium text-white hover:bg-white hover:text-black transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Otwórz w Discordzie</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Full-Width Key Facts Strip */}
        <section
          aria-label="Podstawowe informacje o serwerze"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#262626] border-b border-[#262626] bg-[#060606]"
        >
          {SERVER_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="p-6 sm:p-8 flex flex-col gap-2">
              <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                {item.value}
              </span>
              <span className="text-sm leading-relaxed text-[#8E8E8E]">
                {item.label}
              </span>
            </div>
          ))}
        </section>

        {/* Section 01: Interactive Channel Explorer + Voice Lounge */}
        <section id="kanaly" className="border-b border-[#262626]">
          <div className="p-8 sm:p-10 lg:px-14 lg:py-12 border-b border-[#262626] flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm text-[#888888]">01. Architektura kanałów</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
                Przejrzyste pokoje zamiast informacyjnego szumu
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="group"
              aria-label="Filtruj kanały według kategorii"
              className="inline-flex items-center gap-1 rounded-lg border border-[#262626] bg-[#0A0A0A] p-1 self-start md:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = channelFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setChannelFilter(option.id)}
                    aria-pressed={isActive}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                      isActive
                        ? 'bg-white text-black'
                        : 'text-[#A1A1A1] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-8 divide-y divide-[#262626]">
              {visibleChannels.map((channel) => (
                <div
                  key={channel.id}
                  className="p-6 sm:px-10 lg:px-14 lg:py-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#080808] transition-colors duration-150"
                >
                  <div className="flex flex-col gap-2 max-w-xl">
                    <div className="flex items-center gap-2 text-xs text-[#737373]">
                      <span className="font-mono tabular-nums">{channel.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{channel.typeLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{channel.accessLabel}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {channel.category === 'voice' ? (
                        <Volume2
                          className="w-4 h-4 text-[#A1A1A1] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Hash
                          className="w-4 h-4 text-[#A1A1A1] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <h3 className="text-lg font-semibold text-white font-mono">
                        {channel.name}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-[#A1A1A1]">
                      {channel.description}
                    </p>
                  </div>

                  <a
                    href={DISCORD_INVITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D4] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <span>Wejdź przez zaproszenie</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#262626] bg-[#080808] flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#262626] bg-[#111111]">
                {!loungeImageFailed ? (
                  <img
                    src={LOUNGE_IMAGE}
                    alt="Stanowisko audio do rozmów głosowych na serwerze Community 79"
                    referrerPolicy="no-referrer"
                    onError={() => setLoungeImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                    <Volume2 className="w-8 h-8 text-[#A1A1A1]" aria-hidden="true" />
                    <span className="text-sm text-[#A1A1A1]">Strefa głosowa</span>
                  </div>
                )}
              </div>

              <div className="p-8 flex flex-col justify-between gap-6 flex-1">
                <div className="flex flex-col gap-3">
                  <p className="text-xs text-[#888888]">02. Strefa audio</p>
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    Rozmowy głosowe o wysokiej jakości dźwięku
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A1A1A1]">
                    Od szybkiego sprawdzenia kodu na udostępnionym ekranie po
                    wieczorne rozmowy przy muzyce. Każdy pokój ma jasno określony cel.
                  </p>
                </div>

                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#2E2E2E] bg-black hover:border-[#525252] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#A1A1A1]" aria-hidden="true" />
                  <span>Otwórz serwer na Discordzie</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Section 02: Weekly Events Schedule */}
        <section id="wydarzenia" className="border-b border-[#262626]">
          <div className="p-8 sm:p-10 lg:px-14 lg:py-12 border-b border-[#262626]">
            <p className="text-sm text-[#888888]">03. Rytm tygodnia</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Stałe spotkania społeczności
            </h2>
          </div>

          <div className="divide-y divide-[#262626]">
            {WEEKLY_EVENTS.map((event) => (
              <div
                key={event.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 p-8 sm:px-10 lg:px-14 lg:py-8 items-baseline"
              >
                <div className="md:col-span-3 font-mono text-sm text-[#A1A1A1] tabular-nums">
                  {event.dayTime}
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-base font-semibold text-white">{event.title}</h3>
                  <p className="mt-1 text-xs text-[#737373]">{event.format}</p>
                </div>
                <p className="md:col-span-5 text-sm leading-relaxed text-[#A1A1A1]">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 03: Rules Accordion + Direct Invite Card */}
        <section
          id="zasady"
          className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#262626]"
        >
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14">
            <p className="text-sm text-[#888888]">04. Zasady społeczności</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Cztery proste reguły dla wszystkich
            </h2>

            <div className="mt-8 divide-y divide-[#262626] border-y border-[#262626]">
              {SERVER_RULES.map((rule) => {
                const isOpen = openRuleId === rule.id;
                return (
                  <div key={rule.id}>
                    <button
                      type="button"
                      onClick={() => setOpenRuleId(isOpen ? '' : rule.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#737373] tabular-nums">
                          {rule.index}
                        </span>
                        <span className="text-base font-medium text-white">
                          {rule.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#A1A1A1] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-5 pl-8 pr-6 text-sm leading-relaxed text-[#A1A1A1]">
                        <p className="font-medium text-[#D4D4D4]">{rule.summary}</p>
                        <p className="mt-1.5">{rule.details}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#262626] bg-[#080808] p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-8 vercel-grid-surface">
            <div className="flex flex-col gap-4">
              <p className="text-sm text-[#888888]">Dołączenie zajmuje chwilę</p>
              <h2 className="text-2xl font-semibold tracking-tight text-white [text-wrap:balance]">
                Gotowy wejść do Community 79?
              </h2>
              <p className="text-sm leading-relaxed text-[#A1A1A1]">
                Użyj oficjalnego skróconego zaproszenia poniżej, aby otworzyć
                serwer w aplikacji Discord lub w przeglądarce.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 rounded-lg border border-[#262626] bg-black px-4 py-3">
                <span className="font-mono text-sm text-white truncate">
                  https://{DISCORD_INVITE_DISPLAY}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyInvite('card')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#2E2E2E] bg-[#111111] hover:border-[#525252] px-3 py-1.5 text-xs font-medium text-[#EDEDED] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {copiedLocation === 'card' ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Skopiowano</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Kopiuj</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={DISCORD_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5865F2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <DiscordMark className="w-4 h-4" />
                <span>Otwórz zaproszenie {DISCORD_INVITE_DISPLAY}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="mx-auto max-w-[1200px] px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-[#737373]">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-white">Community 79</span>
          <span aria-hidden="true">·</span>
          <span>© 2026</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#o-serwerze" className="hover:text-white transition-colors">
            O serwerze
          </a>
          <a href="#kanaly" className="hover:text-white transition-colors">
            Kanały
          </a>
          <a href="#wydarzenia" className="hover:text-white transition-colors">
            Wydarzenia
          </a>
          <a href="#zasady" className="hover:text-white transition-colors">
            Zasady
          </a>
          <a
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[#D4D4D4] hover:text-white transition-colors"
          >
            {DISCORD_INVITE_DISPLAY}
          </a>
        </div>
      </footer>
    </div>
  );
}
