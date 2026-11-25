import test from 'node:test';
import assert from 'node:assert/strict';
import { BRANDS, GAMES, SKATERS, VIDEOS } from '../src/data';
import { DECADES, TIMELINE_EVENTS, TRIVIA_QUESTIONS } from '../src/data-history';
import {
  buildArchiveJsonExport,
  buildArchiveMarkdownExport,
  extractDecadesFromEra,
  filterBrands,
  filterGames,
  filterSkaters,
  filterTimeline,
  filterVideos,
  loadBookmarks,
  loadQuizStats,
  makeBookmarkKey,
  normalizeStyleCategory,
  saveBookmarks,
  saveQuizStats,
} from '../src/lib/archive';

class MemoryStorage {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.has(key) ? (this.map.get(key) ?? null) : null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

test('extractDecadesFromEra maps exact years and ranges accurately', () => {
  assert.deepEqual(extractDecadesFromEra('1978'), ['1970s']);
  assert.deepEqual(extractDecadesFromEra('1991'), ['1990s']);
  assert.deepEqual(extractDecadesFromEra('2022'), ['2020s']);
  assert.deepEqual(extractDecadesFromEra('90s-2000s'), ['1990s', '2000s']);
  assert.deepEqual(extractDecadesFromEra('80s-Present'), ['1980s', '1990s', '2000s', '2010s', '2020s']);
});

test('normalizeStyleCategory classifies multi-style skaters cleanly', () => {
  assert.ok(normalizeStyleCategory('Vert/Mega Ramp').includes('Vert & Mega Ramp'));
  assert.ok(normalizeStyleCategory('Freestyle/Street').includes('Freestyle'));
  assert.ok(normalizeStyleCategory('Freestyle/Street').includes('Street'));
  assert.ok(normalizeStyleCategory('Technical Street').includes('Technical Street'));
});

test('full-text search and filters work across Skaters, Brands, Videos, and Games', () => {
  const empty = new Set<string>();

  // Search skater by signature trick & notable video, not just name
  const mullenByTrick = filterSkaters(SKATERS, {
    query: 'impossible',
    decade: '1980s',
    style: 'Freestyle',
    savedOnly: false,
    bookmarks: empty,
  });
  assert.ok(mullenByTrick.some((s) => s.name === 'Rodney Mullen'));

  // Brand filter by decade + category + founder
  const hardware70s = filterBrands(BRANDS, {
    query: 'vitello',
    decade: '1970s',
    category: 'Hardware',
    savedOnly: false,
    bookmarks: empty,
  });
  assert.equal(hardware70s.length, 1);
  assert.equal(hardware70s[0].name, 'Independent Truck Company');

  // Video filter by director & decade
  const jonze90s = filterVideos(VIDEOS, {
    query: 'spike jonze',
    decade: '1990s',
    savedOnly: false,
    bookmarks: empty,
  });
  assert.ok(jonze90s.length >= 2);
  assert.ok(jonze90s.some((v) => v.title === 'Video Days'));

  // Game filter by platform & decade
  const ps1Games = filterGames(GAMES, {
    query: 'ps1',
    decade: '1990s',
    savedOnly: false,
    bookmarks: empty,
  });
  assert.ok(ps1Games.some((g) => g.title === "Tony Hawk's Pro Skater"));
});

test('savedOnly filter isolates bookmarked entries', () => {
  const bookmarks = new Set([makeBookmarkKey('skater', '1'), makeBookmarkKey('video', 'v1')]);
  const savedSkaters = filterSkaters(SKATERS, {
    query: '',
    decade: 'All',
    style: 'All',
    savedOnly: true,
    bookmarks,
  });
  assert.equal(savedSkaters.length, 1);
  assert.equal(savedSkaters[0].name, 'Tony Hawk');

  const savedVideos = filterVideos(VIDEOS, {
    query: '',
    decade: 'All',
    savedOnly: true,
    bookmarks,
  });
  assert.equal(savedVideos.length, 1);
  assert.equal(savedVideos[0].title, 'Video Days');
});

test('timeline covers all seven decades (1960s-2020s) and filters accurately', () => {
  for (const decade of DECADES) {
    const inDecade = filterTimeline(TIMELINE_EVENTS, '', decade, 'All');
    assert.ok(inDecade.length >= 1, `Expected at least one timeline milestone in ${decade}`);
  }
  const olympicHits = filterTimeline(TIMELINE_EVENTS, 'tokyo olympic', '2020s', 'Competition');
  assert.equal(olympicHits.length, 1);
  assert.equal(olympicHits[0].year, 2021);
});

test('trivia questions have valid 4-choice structures and explanations', () => {
  assert.ok(TRIVIA_QUESTIONS.length >= 15);
  for (const q of TRIVIA_QUESTIONS) {
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.ok(q.explanation.length > 20);
  }
});

test('JSON and Markdown archive exporters emit complete structured output', () => {
  const payload = {
    scopeLabel: 'Test Export',
    exportedAt: '2026-11-25T00:00:00.000Z',
    skaters: SKATERS.slice(0, 2),
    brands: BRANDS.slice(0, 1),
    videos: VIDEOS.slice(0, 1),
    games: GAMES.slice(0, 1),
    timeline: TIMELINE_EVENTS.slice(0, 1),
  };

  const jsonRaw = buildArchiveJsonExport(payload);
  const parsed = JSON.parse(jsonRaw);
  assert.equal(parsed.counts.skaters, 2);
  assert.equal(parsed.counts.brands, 1);
  assert.equal(parsed.counts.videos, 1);
  assert.equal(parsed.counts.games, 1);
  assert.equal(parsed.counts.timeline, 1);
  assert.ok(parsed.skaters[0].signatureTrick);

  const md = buildArchiveMarkdownExport(payload);
  assert.match(md, /# Skate Archive Heaven — Test Export/);
  assert.match(md, /## Skaters/);
  assert.match(md, /Tony Hawk/);
  assert.match(md, /## Legendary Skate Videos/);
  assert.match(md, /## Skateboarding History Timeline/);
});

test('localStorage persistence helpers round-trip and tolerate corrupted values', () => {
  const store = new MemoryStorage();
  const bookmarks = new Set(['skater:1', 'video:v1']);
  saveBookmarks(bookmarks, store);
  assert.deepEqual(Array.from(loadBookmarks(store)), ['skater:1', 'video:v1']);

  saveQuizStats(
    {
      bestScore: 14,
      bestPercent: 88,
      bestStreak: 9,
      quizzesCompleted: 2,
      totalCorrect: 26,
      totalAnswered: 32,
      lastPlayedIso: '2026-11-25T12:00:00.000Z',
    },
    store
  );
  const loadedStats = loadQuizStats(store);
  assert.equal(loadedStats.bestPercent, 88);
  assert.equal(loadedStats.bestStreak, 9);

  // Corrupted storage recovery
  store.setItem('skate-archive-heaven:bookmarks:v1', '{broken-json');
  assert.equal(loadBookmarks(store).size, 0);
});
