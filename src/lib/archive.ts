import type { Brand, Game, Skater, Video } from '../data';
import { getSkaterTrick } from '../data';
import type { Decade, TimelineCategory, TimelineEvent } from '../data-history';
import { DECADES } from '../data-history';

export type ArchiveEntityType = 'skater' | 'brand' | 'video' | 'game';

export type StyleCategory =
  | 'All'
  | 'Street'
  | 'Technical Street'
  | 'Vert & Mega Ramp'
  | 'Transition & Park'
  | 'All-Terrain'
  | 'Freestyle'
  | 'Contest';

export const STYLE_CATEGORIES: StyleCategory[] = [
  'All',
  'Street',
  'Technical Street',
  'Vert & Mega Ramp',
  'Transition & Park',
  'All-Terrain',
  'Freestyle',
  'Contest',
];

export const BRAND_CATEGORIES = ['All', 'Decks', 'Hardware', 'Media', 'Footwear'] as const;
export type BrandCategoryFilter = (typeof BRAND_CATEGORIES)[number];

export interface QuizStats {
  bestScore: number;
  bestPercent: number;
  bestStreak: number;
  quizzesCompleted: number;
  totalCorrect: number;
  totalAnswered: number;
  lastPlayedIso: string | null;
}

export const DEFAULT_QUIZ_STATS: QuizStats = {
  bestScore: 0,
  bestPercent: 0,
  bestStreak: 0,
  quizzesCompleted: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  lastPlayedIso: null,
};

export const BOOKMARKS_STORAGE_KEY = 'skate-archive-heaven:bookmarks:v1';
export const QUIZ_STATS_STORAGE_KEY = 'skate-archive-heaven:quiz-stats:v1';

export function makeBookmarkKey(type: ArchiveEntityType, id: string): string {
  return `${type}:${id}`;
}

export function extractDecadesFromEra(eraOrYear: string): Decade[] {
  const input = eraOrYear.trim().toLowerCase();
  if (!input) return [];

  // Single 4-digit year e.g. "1978", "2003"
  const exactYear = input.match(/^(\d{4})$/);
  if (exactYear) {
    const year = Number(exactYear[1]);
    const decadeStart = Math.floor(year / 10) * 10;
    const candidate = `${decadeStart}s` as Decade;
    return DECADES.includes(candidate) ? [candidate] : [];
  }

  const decadeMap: Record<string, number> = {
    '60s': 1960,
    '1960s': 1960,
    '70s': 1970,
    '1970s': 1970,
    '80s': 1980,
    '1980s': 1980,
    '90s': 1990,
    '1990s': 1990,
    '2000s': 2000,
    '2010s': 2010,
    '2020s': 2020,
    present: 2020,
  };

  const parts = input.split('-').map((p) => p.trim());
  if (parts.length === 2 && decadeMap[parts[0]] && decadeMap[parts[1]]) {
    const start = decadeMap[parts[0]];
    const end = decadeMap[parts[1]];
    return DECADES.filter((d) => {
      const val = Number(d.slice(0, 4));
      return val >= start && val <= end;
    });
  }

  if (decadeMap[input]) {
    const d = `${decadeMap[input]}s` as Decade;
    return DECADES.includes(d) ? [d] : [];
  }

  // Fallback: match any year digits inside the string
  const anyYear = input.match(/(19[6-9]\d|20[0-2]\d)/);
  if (anyYear) {
    const dec = `${Math.floor(Number(anyYear[1]) / 10) * 10}s` as Decade;
    return DECADES.includes(dec) ? [dec] : [];
  }

  return [];
}

export function normalizeStyleCategory(style: string): StyleCategory[] {
  const s = style.toLowerCase();
  const categories = new Set<StyleCategory>();

  if (s.includes('technical')) categories.add('Technical Street');
  if (s.includes('street')) categories.add('Street');
  if (s.includes('vert') || s.includes('mega ramp')) categories.add('Vert & Mega Ramp');
  if (s.includes('transition') || s.includes('park')) categories.add('Transition & Park');
  if (s.includes('all-terrain')) categories.add('All-Terrain');
  if (s.includes('freestyle')) categories.add('Freestyle');
  if (s.includes('contest')) categories.add('Contest');

  if (categories.size === 0) categories.add('Street');
  return Array.from(categories);
}

function matchesSearchTokens(haystack: string, query: string): boolean {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return true;
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const lower = haystack.toLowerCase();
  return tokens.every((token) => lower.includes(token));
}

export interface SkaterFilterOptions {
  query: string;
  decade: Decade | 'All';
  style: StyleCategory;
  savedOnly: boolean;
  bookmarks: ReadonlySet<string>;
}

export function filterSkaters(skaters: Skater[], opts: SkaterFilterOptions): Skater[] {
  return skaters.filter((skater) => {
    if (opts.savedOnly && !opts.bookmarks.has(makeBookmarkKey('skater', skater.id))) {
      return false;
    }
    if (opts.decade !== 'All' && !extractDecadesFromEra(skater.era).includes(opts.decade)) {
      return false;
    }
    if (opts.style !== 'All' && !normalizeStyleCategory(skater.style).includes(opts.style)) {
      return false;
    }
    const searchable = [
      skater.name,
      skater.era,
      skater.style,
      skater.description,
      getSkaterTrick(skater),
      ...skater.notableVideos,
    ].join(' ');
    return matchesSearchTokens(searchable, opts.query);
  });
}

export interface BrandFilterOptions {
  query: string;
  decade: Decade | 'All';
  category: BrandCategoryFilter;
  savedOnly: boolean;
  bookmarks: ReadonlySet<string>;
}

export function filterBrands(brands: Brand[], opts: BrandFilterOptions): Brand[] {
  return brands.filter((brand) => {
    if (opts.savedOnly && !opts.bookmarks.has(makeBookmarkKey('brand', brand.id))) {
      return false;
    }
    if (opts.decade !== 'All' && !extractDecadesFromEra(brand.founded).includes(opts.decade)) {
      return false;
    }
    if (opts.category !== 'All' && brand.category !== opts.category) {
      return false;
    }
    const searchable = [brand.name, brand.founded, brand.founder, brand.category, brand.description].join(' ');
    return matchesSearchTokens(searchable, opts.query);
  });
}

export interface VideoFilterOptions {
  query: string;
  decade: Decade | 'All';
  savedOnly: boolean;
  bookmarks: ReadonlySet<string>;
}

export function filterVideos(videos: Video[], opts: VideoFilterOptions): Video[] {
  return videos.filter((video) => {
    if (opts.savedOnly && !opts.bookmarks.has(makeBookmarkKey('video', video.id))) {
      return false;
    }
    if (opts.decade !== 'All' && !extractDecadesFromEra(video.year).includes(opts.decade)) {
      return false;
    }
    const searchable = [
      video.title,
      video.year,
      video.brand,
      video.director,
      video.description,
      ...video.skaters,
    ].join(' ');
    return matchesSearchTokens(searchable, opts.query);
  });
}

export interface GameFilterOptions {
  query: string;
  decade: Decade | 'All';
  savedOnly: boolean;
  bookmarks: ReadonlySet<string>;
}

export function filterGames(games: Game[], opts: GameFilterOptions): Game[] {
  return games.filter((game) => {
    if (opts.savedOnly && !opts.bookmarks.has(makeBookmarkKey('game', game.id))) {
      return false;
    }
    if (opts.decade !== 'All' && !extractDecadesFromEra(game.year).includes(opts.decade)) {
      return false;
    }
    const searchable = [game.title, game.year, game.platform, game.description].join(' ');
    return matchesSearchTokens(searchable, opts.query);
  });
}

export function filterTimeline(
  events: TimelineEvent[],
  query: string,
  decade: Decade | 'All',
  category: TimelineCategory | 'All'
): TimelineEvent[] {
  return events.filter((ev) => {
    if (decade !== 'All' && ev.decade !== decade) return false;
    if (category !== 'All' && ev.category !== category) return false;
    const searchable = [
      String(ev.year),
      ev.decade,
      ev.title,
      ev.category,
      ev.summary,
      ev.impact,
      ...ev.relatedNames,
    ].join(' ');
    return matchesSearchTokens(searchable, query);
  });
}

export interface ArchiveExportPayload {
  scopeLabel: string;
  exportedAt: string;
  skaters: Skater[];
  brands: Brand[];
  videos: Video[];
  games: Game[];
  timeline?: TimelineEvent[];
}

export function buildArchiveJsonExport(payload: ArchiveExportPayload): string {
  const data = {
    source: 'Skate Archive Heaven',
    url: 'https://skate-archive-heaven.nealfrazier.tech/',
    scope: payload.scopeLabel,
    exportedAt: payload.exportedAt,
    counts: {
      skaters: payload.skaters.length,
      brands: payload.brands.length,
      videos: payload.videos.length,
      games: payload.games.length,
      timeline: payload.timeline?.length ?? 0,
    },
    skaters: payload.skaters.map((s) => ({
      ...s,
      signatureTrick: getSkaterTrick(s),
    })),
    brands: payload.brands,
    videos: payload.videos,
    games: payload.games,
    ...(payload.timeline ? { timeline: payload.timeline } : {}),
  };
  return JSON.stringify(data, null, 2);
}

export function buildArchiveMarkdownExport(payload: ArchiveExportPayload): string {
  const lines: string[] = [
    `# Skate Archive Heaven — ${payload.scopeLabel}`,
    '',
    `- **Source**: https://skate-archive-heaven.nealfrazier.tech/`,
    `- **Exported**: ${payload.exportedAt}`,
    `- **Totals**: ${payload.skaters.length} Skaters · ${payload.brands.length} Brands · ${payload.videos.length} Videos · ${payload.games.length} Games${payload.timeline ? ` · ${payload.timeline.length} Timeline Milestones` : ''}`,
    '',
  ];

  if (payload.skaters.length > 0) {
    lines.push('## Skaters', '');
    for (const s of payload.skaters) {
      lines.push(
        `### ${s.name} (${s.era} · ${s.style})`,
        `- **Signature Trick**: ${getSkaterTrick(s)}`,
        `- **Notable Videos**: ${s.notableVideos.join(', ')}`,
        `- ${s.description}`,
        ''
      );
    }
  }

  if (payload.brands.length > 0) {
    lines.push('## Iconic Brands', '');
    for (const b of payload.brands) {
      lines.push(
        `### ${b.name} (Est. ${b.founded} · ${b.category})`,
        `- **Founders**: ${b.founder}`,
        `- ${b.description}`,
        ''
      );
    }
  }

  if (payload.videos.length > 0) {
    lines.push('## Legendary Skate Videos', '');
    for (const v of payload.videos) {
      lines.push(
        `### ${v.title} (${v.year} · ${v.brand})`,
        `- **Director**: ${v.director}`,
        `- **Featured Skaters**: ${v.skaters.join(', ')}`,
        `- **Watch / Archive Search**: ${v.link}`,
        `- ${v.description}`,
        ''
      );
    }
  }

  if (payload.games.length > 0) {
    lines.push('## Skateboarding Games', '');
    for (const g of payload.games) {
      lines.push(
        `### ${g.title} (${g.year})`,
        `- **Platforms**: ${g.platform}`,
        `- ${g.description}`,
        ''
      );
    }
  }

  if (payload.timeline && payload.timeline.length > 0) {
    lines.push('## Skateboarding History Timeline (1960s–2020s)', '');
    for (const t of payload.timeline) {
      lines.push(
        `### ${t.year} — ${t.title} [${t.category}]`,
        `- ${t.summary}`,
        `- **Historical Impact**: ${t.impact}`,
        ''
      );
    }
  }

  return lines.join('\n');
}

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function resolveStorage(customStorage?: StorageLike): StorageLike | null {
  if (customStorage) return customStorage;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function loadBookmarks(storage?: StorageLike): Set<string> {
  const store = resolveStorage(storage);
  if (!store) return new Set();
  try {
    const raw = store.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // ignore malformed localStorage
  }
  return new Set();
}

export function saveBookmarks(bookmarks: ReadonlySet<string>, storage?: StorageLike): void {
  const store = resolveStorage(storage);
  if (!store) return;
  try {
    store.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(Array.from(bookmarks)));
  } catch {
    // ignore quota errors
  }
}

export function loadQuizStats(storage?: StorageLike): QuizStats {
  const store = resolveStorage(storage);
  if (!store) return { ...DEFAULT_QUIZ_STATS };
  try {
    const raw = store.getItem(QUIZ_STATS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_QUIZ_STATS };
    const parsed = JSON.parse(raw);
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      bestPercent: typeof parsed.bestPercent === 'number' ? parsed.bestPercent : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      quizzesCompleted: typeof parsed.quizzesCompleted === 'number' ? parsed.quizzesCompleted : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      totalAnswered: typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
      lastPlayedIso: typeof parsed.lastPlayedIso === 'string' ? parsed.lastPlayedIso : null,
    };
  } catch {
    return { ...DEFAULT_QUIZ_STATS };
  }
}

export function saveQuizStats(stats: QuizStats, storage?: StorageLike): void {
  const store = resolveStorage(storage);
  if (!store) return;
  try {
    store.setItem(QUIZ_STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // ignore quota errors
  }
}
