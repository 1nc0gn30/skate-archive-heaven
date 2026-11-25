import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  Check,
  ChevronRight,
  Clock,
  Coffee,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  FileText,
  Gamepad2,
  HelpCircle,
  Music,
  RotateCcw,
  Search,
  Shield,
  SkipForward,
  Users,
  Video as VideoIcon,
  Volume2,
  X,
} from 'lucide-react';
import {
  BRANDS,
  GAMES,
  SKATERS,
  SKATER_IMAGES,
  SOUNDTRACK,
  VIDEOS,
  getSkaterTrick,
  type Brand,
  type Game,
  type Skater,
  type Video,
} from './data';
import {
  DECADES,
  TIMELINE_EVENTS,
  TRIVIA_QUESTIONS,
  type Decade,
  type TimelineCategory,
} from './data-history';
import {
  BRAND_CATEGORIES,
  DEFAULT_QUIZ_STATS,
  STYLE_CATEGORIES,
  buildArchiveJsonExport,
  buildArchiveMarkdownExport,
  filterBrands,
  filterGames,
  filterSkaters,
  filterTimeline,
  filterVideos,
  loadBookmarks,
  loadQuizStats,
  makeBookmarkKey,
  saveBookmarks,
  saveQuizStats,
  type ArchiveEntityType,
  type BrandCategoryFilter,
  type QuizStats,
  type StyleCategory,
} from './lib/archive';
import { TimelineView } from './components/TimelineView';
import { TriviaView } from './components/TriviaView';

type Tab = 'skaters' | 'brands' | 'videos' | 'games' | 'timeline' | 'trivia';
type ExportScope = 'filtered' | 'saved' | 'full';

type SelectedArchiveEntry =
  | { type: 'skater'; data: Skater }
  | { type: 'brand'; data: Brand }
  | { type: 'video'; data: Video }
  | { type: 'game'; data: Game };

const STRIPE_COFFEE_URL = 'https://buy.stripe.com/3cIfZg27PdKo2D64Ocfw40X';
const SOLANA_WALLET = 'GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK';
const GITHUB_REPO_URL = 'https://github.com/1nc0gn30/skate-archive-heaven';
const NULLAI_URL = 'https://nullai.tech';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('skaters');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDecade, setSelectedDecade] = useState<Decade | 'All'>('All');
  const [selectedStyle, setSelectedStyle] = useState<StyleCategory>('All');
  const [selectedBrandCategory, setSelectedBrandCategory] = useState<BrandCategoryFilter>('All');
  const [timelineCategory, setTimelineCategory] = useState<TimelineCategory | 'All'>('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [exportScope, setExportScope] = useState<ExportScope>('filtered');

  const [selectedEntry, setSelectedEntry] = useState<SelectedArchiveEntry | null>(null);
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => loadBookmarks());
  const [quizStats, setQuizStats] = useState<QuizStats>(() => loadQuizStats());

  // Arcade HUD state
  const [score, setScore] = useState(0);
  const [specialMeter, setSpecialMeter] = useState(0);
  const [isSpecial, setIsSpecial] = useState(false);
  const [lastTrick, setLastTrick] = useState<string | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [copiedSolana, setCopiedSolana] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  // Audio player state (opt-in only, preload="none", safe error handling)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    saveQuizStats(quizStats);
  }, [quizStats]);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
        setAudioUnavailable(true);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
    const onPointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      setEyeOffset({ x: clamp(x * 5, -5, 5), y: clamp(y * 5, -5, 5) });
    };
    const onPointerLeave = () => setEyeOffset({ x: 0, y: 0 });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  useEffect(() => {
    if (specialMeter >= 100 && !isSpecial) {
      setIsSpecial(true);
      setScore((prev) => prev + 5000);
      setLastTrick('SPECIAL ACTIVATED (+5,000)');
      const timer = setTimeout(() => {
        setIsSpecial(false);
        setSpecialMeter(0);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [specialMeter, isSpecial]);

  useEffect(() => {
    if (!selectedEntry) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedEntry(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEntry]);

  useEffect(() => {
    return () => {
      if (trickTimer.current) clearTimeout(trickTimer.current);
    };
  }, []);

  const addScore = (points: number, trickLabel: string) => {
    setScore((prev) => prev + points);
    setSpecialMeter((prev) => Math.min(100, prev + 14));
    setLastTrick(`${trickLabel} (+${points})`);
    if (trickTimer.current) clearTimeout(trickTimer.current);
    trickTimer.current = setTimeout(() => setLastTrick(null), 2400);
  };

  const toggleBookmark = (type: ArchiveEntityType, id: string, label: string) => {
    const key = makeBookmarkKey(type, id);
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
        addScore(250, `SAVED ${label.toUpperCase().slice(0, 18)}`);
      }
      return next;
    });
  };

  const isBookmarked = (type: ArchiveEntityType, id: string) => bookmarks.has(makeBookmarkKey(type, id));

  const filteredSkaters = useMemo(
    () =>
      filterSkaters(SKATERS, {
        query: searchQuery,
        decade: selectedDecade,
        style: selectedStyle,
        savedOnly,
        bookmarks,
      }),
    [searchQuery, selectedDecade, selectedStyle, savedOnly, bookmarks]
  );

  const filteredBrands = useMemo(
    () =>
      filterBrands(BRANDS, {
        query: searchQuery,
        decade: selectedDecade,
        category: selectedBrandCategory,
        savedOnly,
        bookmarks,
      }),
    [searchQuery, selectedDecade, selectedBrandCategory, savedOnly, bookmarks]
  );

  const filteredVideos = useMemo(
    () =>
      filterVideos(VIDEOS, {
        query: searchQuery,
        decade: selectedDecade,
        savedOnly,
        bookmarks,
      }),
    [searchQuery, selectedDecade, savedOnly, bookmarks]
  );

  const filteredGames = useMemo(
    () =>
      filterGames(GAMES, {
        query: searchQuery,
        decade: selectedDecade,
        savedOnly,
        bookmarks,
      }),
    [searchQuery, selectedDecade, savedOnly, bookmarks]
  );

  const filteredTimeline = useMemo(
    () => filterTimeline(TIMELINE_EVENTS, searchQuery, selectedDecade, timelineCategory),
    [searchQuery, selectedDecade, timelineCategory]
  );

  const savedCounts = useMemo(() => {
    return {
      skaters: SKATERS.filter((s) => bookmarks.has(makeBookmarkKey('skater', s.id))),
      brands: BRANDS.filter((b) => bookmarks.has(makeBookmarkKey('brand', b.id))),
      videos: VIDEOS.filter((v) => bookmarks.has(makeBookmarkKey('video', v.id))),
      games: GAMES.filter((g) => bookmarks.has(makeBookmarkKey('game', g.id))),
    };
  }, [bookmarks]);

  const totalSaved = bookmarks.size;

  const inspectByName = (name: string) => {
    const lower = name.toLowerCase();
    const skater = SKATERS.find((s) => s.name.toLowerCase() === lower);
    if (skater) {
      setSelectedEntry({ type: 'skater', data: skater });
      addScore(350, getSkaterTrick(skater));
      return;
    }
    const video = VIDEOS.find((v) => v.title.toLowerCase() === lower);
    if (video) {
      setSelectedEntry({ type: 'video', data: video });
      addScore(350, 'TAPE INSPECT');
      return;
    }
    const brand = BRANDS.find((b) => b.name.toLowerCase() === lower);
    if (brand) {
      setSelectedEntry({ type: 'brand', data: brand });
      addScore(350, 'BRAND 50-50');
      return;
    }
    const game = GAMES.find((g) => g.title.toLowerCase() === lower);
    if (game) {
      setSelectedEntry({ type: 'game', data: game });
      addScore(350, 'GAME REVERT');
      return;
    }
    setActiveTab('skaters');
    setSearchQuery(name);
    setSelectedDecade('All');
    setSelectedStyle('All');
    setSavedOnly(false);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDecade('All');
    setSelectedStyle('All');
    setSelectedBrandCategory('All');
    setTimelineCategory('All');
    setSavedOnly(false);
  };

  const triggerDownload = (format: 'json' | 'md') => {
    const exportedAt = new Date().toISOString();
    const payload =
      exportScope === 'full'
        ? {
            scopeLabel: 'Complete Archive',
            exportedAt,
            skaters: SKATERS,
            brands: BRANDS,
            videos: VIDEOS,
            games: GAMES,
            timeline: TIMELINE_EVENTS,
          }
        : exportScope === 'saved'
          ? {
              scopeLabel: 'Saved Watchlist & Favorites',
              exportedAt,
              skaters: savedCounts.skaters,
              brands: savedCounts.brands,
              videos: savedCounts.videos,
              games: savedCounts.games,
            }
          : {
              scopeLabel: `Filtered View (${activeTab.toUpperCase()})`,
              exportedAt,
              skaters: activeTab === 'skaters' ? filteredSkaters : [],
              brands: activeTab === 'brands' ? filteredBrands : [],
              videos: activeTab === 'videos' ? filteredVideos : [],
              games: activeTab === 'games' ? filteredGames : [],
              timeline: activeTab === 'timeline' ? filteredTimeline : undefined,
            };

    const content =
      format === 'json' ? buildArchiveJsonExport(payload) : buildArchiveMarkdownExport(payload);
    const mime = format === 'json' ? 'application/json;charset=utf-8' : 'text/markdown;charset=utf-8';
    const filename = `skate-archive-heaven-${exportScope}.${format}`;

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportFeedback(`Downloaded ${filename}`);
    addScore(500, `EXPORT ${format.toUpperCase()}`);
    setTimeout(() => setExportFeedback(null), 2800);
  };

  const handleCopySolana = async () => {
    try {
      await navigator.clipboard.writeText(SOLANA_WALLET);
      setCopiedSolana(true);
      setTimeout(() => setCopiedSolana(false), 2200);
    } catch {
      setCopiedSolana(false);
    }
  };

  const catalogTab =
    activeTab === 'skaters' || activeTab === 'brands' || activeTab === 'videos' || activeTab === 'games';

  const activeResultCount =
    activeTab === 'skaters'
      ? filteredSkaters.length
      : activeTab === 'brands'
        ? filteredBrands.length
        : activeTab === 'videos'
          ? filteredVideos.length
          : activeTab === 'games'
            ? filteredGames.length
            : activeTab === 'timeline'
              ? filteredTimeline.length
              : TRIVIA_QUESTIONS.length;

  const availableDecades: Array<Decade | 'All'> =
    activeTab === 'skaters'
      ? ['All', '1980s', '1990s', '2000s', '2010s', '2020s']
      : activeTab === 'brands'
        ? ['All', '1970s', '1980s', '1990s', '2000s', '2010s']
        : activeTab === 'videos'
          ? ['All', '1980s', '1990s', '2000s', '2010s']
          : ['All', '1990s', '2000s', '2010s', '2020s'];

  return (
    <div
      className="min-h-screen bg-[#080a10] bg-carbon-grid text-[#f8fafc] selection:bg-[#f4d03f] selection:text-black flex flex-col relative"
      style={{ '--eye-x': `${eyeOffset.x}px`, '--eye-y': `${eyeOffset.y}px` } as React.CSSProperties}
    >
      <div className="crt-overlay" aria-hidden="true" />

      <audio
        ref={audioRef}
        src={SOUNDTRACK[currentTrackIndex].url}
        preload="none"
        onEnded={() => setCurrentTrackIndex((prev) => (prev + 1) % SOUNDTRACK.length)}
        onError={() => {
          setIsPlaying(false);
          setAudioUnavailable(true);
        }}
      />

      {/* Sticky Header & Arcade HUD */}
      <header className="sticky top-0 z-50 bg-[#080a10]/95 backdrop-blur-xl border-b border-white/10">
        {/* Top Arcade HUD Strip */}
        <div className="border-b border-white/10 bg-black/50 px-4 md:px-6 h-10 flex items-center">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-game text-[8px] text-[#8a96ad] hidden sm:inline">TAPES</span>
              <div className="flex items-center gap-1.5" aria-label="Secret tapes collected">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    title={`Secret Tape ${i}: ${(i * 2500).toLocaleString()} PTS`}
                    className={`cassette-tape-mini ${score >= i * 2500 ? 'collected' : ''}`}
                  />
                ))}
              </div>
              {lastTrick && (
                <span className="hidden md:inline-block font-mono text-xs text-[#22c55e] truncate ml-2">
                  {lastTrick}
                </span>
              )}
            </div>

            <div className="flex-1 max-w-[140px] sm:max-w-[220px]">
              <div
                className={`w-full h-3 rounded-full bg-white/5 border border-white/15 overflow-hidden relative ${
                  isSpecial ? 'special-meter-glow' : ''
                }`}
                role="progressbar"
                aria-label="Special meter"
                aria-valuenow={specialMeter}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-[#f4d03f] transition-all duration-300"
                  style={{ width: `${specialMeter}%` }}
                />
                <span
                  className={`absolute inset-0 flex items-center justify-center font-game text-[7px] ${
                    specialMeter > 55 ? 'text-black' : 'text-white'
                  }`}
                >
                  {isSpecial ? 'SPECIAL' : 'SPECIAL METER'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="font-mono text-xs sm:text-sm text-[#f4d03f] font-semibold">
                <span className="text-[#8a96ad] text-[10px] mr-1.5 hidden sm:inline">PTS</span>
                {score.toLocaleString()}
              </div>
              <div className="hidden md:flex items-center gap-1 border-l border-white/10 pl-3">
                <span className="font-mono text-[11px] text-[#8a96ad] truncate max-w-[140px]">
                  {audioUnavailable ? 'Audio preview offline' : SOUNDTRACK[currentTrackIndex].title}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAudioUnavailable(false);
                    setIsPlaying((prev) => !prev);
                  }}
                  aria-label={isPlaying ? 'Pause soundtrack preview' : 'Play soundtrack preview'}
                  aria-pressed={isPlaying}
                  className={`w-7 h-7 rounded-md border flex items-center justify-center transition-colors ${
                    isPlaying
                      ? 'border-[#f4d03f] text-[#f4d03f] bg-[#f4d03f]/10'
                      : 'border-white/15 text-[#b8c2d6] hover:text-white hover:border-white/35'
                  }`}
                >
                  {isPlaying ? <Volume2 size={14} aria-hidden="true" /> : <Music size={14} aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAudioUnavailable(false);
                    setCurrentTrackIndex((prev) => (prev + 1) % SOUNDTRACK.length);
                  }}
                  aria-label="Next soundtrack preview"
                  className="w-7 h-7 rounded-md border border-white/15 text-[#b8c2d6] hover:text-white hover:border-white/35 flex items-center justify-center transition-colors"
                >
                  <SkipForward size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="px-4 md:px-6 py-3">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('skaters')}
                className="flex items-center gap-3 text-left group"
              >
                <div className="eyeball-logo" aria-hidden="true">
                  <div className="eyeball-iris">
                    <div className="eyeball-pupil" />
                  </div>
                </div>
                <div className="min-w-0">
                  <span className="block font-game text-[10px] sm:text-xs text-[#f4d03f] tracking-tight truncate">
                    SKATE ARCHIVE HEAVEN
                  </span>
                  <span className="block font-mono text-[10px] sm:text-[11px] text-[#8a96ad] truncate">
                    <span className="hidden sm:inline">CULTURAL &amp; EDUCATIONAL ARCHIVE · </span>
                    <span className="sm:hidden">EDUCATIONAL ARCHIVE · </span>v2.0
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!catalogTab) setActiveTab('skaters');
                  setSavedOnly((prev) => !prev);
                }}
                aria-pressed={savedOnly}
                className={`lg:hidden inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg font-mono text-xs border whitespace-nowrap shrink-0 transition-colors ${
                  savedOnly
                    ? 'bg-[#f4d03f] text-black border-[#f4d03f] font-semibold'
                    : 'bg-white/5 text-[#f8fafc] border-white/15 hover:border-[#f4d03f]'
                }`}
              >
                <Bookmark size={14} aria-hidden="true" />
                <span>Saved ({totalSaved})</span>
              </button>
            </div>

            <nav aria-label="Archive sections" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
              <NavTab
                active={activeTab === 'skaters'}
                onClick={() => setActiveTab('skaters')}
                label="Skaters"
                count={SKATERS.length}
                icon={<Users size={15} aria-hidden="true" />}
              />
              <NavTab
                active={activeTab === 'brands'}
                onClick={() => setActiveTab('brands')}
                label="Brands"
                count={BRANDS.length}
                icon={<Shield size={15} aria-hidden="true" />}
              />
              <NavTab
                active={activeTab === 'videos'}
                onClick={() => setActiveTab('videos')}
                label="Videos"
                count={VIDEOS.length}
                icon={<VideoIcon size={15} aria-hidden="true" />}
              />
              <NavTab
                active={activeTab === 'games'}
                onClick={() => setActiveTab('games')}
                label="Games"
                count={GAMES.length}
                icon={<Gamepad2 size={15} aria-hidden="true" />}
              />
              <NavTab
                active={activeTab === 'timeline'}
                onClick={() => setActiveTab('timeline')}
                label="Timeline"
                icon={<Clock size={15} aria-hidden="true" />}
              />
              <NavTab
                active={activeTab === 'trivia'}
                onClick={() => setActiveTab('trivia')}
                label="Trivia"
                icon={<HelpCircle size={15} aria-hidden="true" />}
              />
            </nav>

            <div className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!catalogTab) setActiveTab('skaters');
                  setSavedOnly((prev) => !prev);
                }}
                aria-pressed={savedOnly}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg font-mono text-xs border transition-colors ${
                  savedOnly
                    ? 'bg-[#f4d03f] text-black border-[#f4d03f] font-semibold'
                    : 'bg-white/5 text-[#f8fafc] border-white/15 hover:border-[#f4d03f]'
                }`}
              >
                <Bookmark size={14} aria-hidden="true" />
                <span>Saved ({totalSaved})</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 md:py-10 space-y-8 relative z-10">
        {/* Focused Hero Banner */}
        <section className="archive-panel rounded-2xl p-6 md:p-8 border-l-4 border-l-[#f4d03f]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f4d03f]">
                OPEN-ACCESS SKATEBOARDING ARCHIVE · 1960s–2020s
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                Historical Skaters, Iconic Brands &amp; Classic Videos
              </h1>
              <p className="text-sm sm:text-base text-[#b8c2d6] leading-relaxed">
                Search across {SKATERS.length} skaters, {BRANDS.length} brands, {VIDEOS.length} landmark skate videos, and {GAMES.length} games. Bookmark favorites to your local watchlist, walk the 1960s–2020s history timeline, test your knowledge, and export JSON or Markdown offline.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 lg:shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('timeline')}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#f4d03f] text-black font-semibold text-sm whitespace-nowrap hover:bg-white transition-colors"
              >
                <Clock size={16} aria-hidden="true" />
                Explore Timeline
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('trivia')}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-white/5 border border-white/15 text-white font-medium text-sm whitespace-nowrap hover:border-[#f4d03f] hover:text-[#f4d03f] transition-colors"
              >
                <HelpCircle size={16} aria-hidden="true" />
                Take Trivia Quiz
              </button>
              <button
                type="button"
                onClick={() => triggerDownload('json')}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-white/5 border border-white/15 text-[#b8c2d6] font-mono text-xs whitespace-nowrap hover:border-[#f4d03f] hover:text-white transition-colors"
              >
                <Download size={15} aria-hidden="true" />
                Export JSON
              </button>
            </div>
          </div>

          {exportFeedback && (
            <p role="status" className="mt-4 font-mono text-xs text-[#22c55e]">
              ✓ {exportFeedback}
            </p>
          )}
        </section>

        {/* Interactive Views */}
        {activeTab === 'timeline' ? (
          <TimelineView
            events={filteredTimeline}
            totalEvents={TIMELINE_EVENTS.length}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedDecade={selectedDecade}
            onSelectDecade={setSelectedDecade}
            selectedCategory={timelineCategory}
            onSelectCategory={setTimelineCategory}
            onInspectRelatedName={inspectByName}
          />
        ) : activeTab === 'trivia' ? (
          <TriviaView
            questions={TRIVIA_QUESTIONS}
            stats={quizStats}
            onAnswerRecorded={(correct, streak) => {
              if (correct) addScore(1000, `TRIVIA STREAK x${streak}`);
              setQuizStats((prev) => ({
                ...prev,
                totalAnswered: prev.totalAnswered + 1,
                totalCorrect: prev.totalCorrect + (correct ? 1 : 0),
                bestStreak: Math.max(prev.bestStreak, streak),
                lastPlayedIso: new Date().toISOString(),
              }));
            }}
            onQuizFinished={(correct, total, runBestStreak) => {
              const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
              setQuizStats((prev) => ({
                ...prev,
                quizzesCompleted: prev.quizzesCompleted + 1,
                bestScore: Math.max(prev.bestScore, correct),
                bestPercent: Math.max(prev.bestPercent, percent),
                bestStreak: Math.max(prev.bestStreak, runBestStreak),
                lastPlayedIso: new Date().toISOString(),
              }));
            }}
            onResetStats={() => setQuizStats({ ...DEFAULT_QUIZ_STATS })}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sidebar: Search, Era/Style Filters & Export */}
            <aside aria-label="Archive filters and export" className="lg:col-span-3 space-y-5 lg:sticky lg:top-32">
              <div className="archive-panel rounded-xl p-5 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-game text-[10px] text-[#f4d03f] uppercase tracking-wider">
                    Filter Archive
                  </h2>
                  <span className="font-mono text-xs text-[#8a96ad]">
                    {activeResultCount} shown
                  </span>
                </div>

                {/* Full-Text Search */}
                <div>
                  <label htmlFor="archive-search" className="block font-mono text-xs text-[#8a96ad] mb-1.5">
                    Full-text search
                  </label>
                  <div className="relative">
                    <Search
                      size={15}
                      aria-hidden="true"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a96ad]"
                    />
                    <input
                      id="archive-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, trick, era..."
                      autoComplete="off"
                      className="w-full min-h-[44px] rounded-lg bg-black/60 border border-white/15 pl-9 pr-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-[#f4d03f]"
                    />
                  </div>
                </div>

                {/* Era / Decade Filter */}
                <div>
                  <p className="font-mono text-xs text-[#8a96ad] mb-2">Era / Decade</p>
                  <div className="flex flex-wrap gap-1.5">
                    {availableDecades.map((decade) => {
                      const active = selectedDecade === decade;
                      return (
                        <button
                          key={decade}
                          type="button"
                          onClick={() => setSelectedDecade(decade)}
                          aria-pressed={active}
                          className={`min-h-[36px] px-2.5 rounded-lg font-mono text-xs border transition-colors ${
                            active
                              ? 'bg-[#f4d03f] text-black border-[#f4d03f] font-semibold'
                              : 'bg-black/40 text-[#b8c2d6] border-white/10 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {decade}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Style Filter for Skaters */}
                {activeTab === 'skaters' && (
                  <div>
                    <label htmlFor="style-filter" className="block font-mono text-xs text-[#8a96ad] mb-1.5">
                      Skating Style
                    </label>
                    <select
                      id="style-filter"
                      value={selectedStyle}
                      onChange={(e) => setSelectedStyle(e.target.value as StyleCategory)}
                      className="w-full min-h-[44px] rounded-lg bg-black/60 border border-white/15 px-3 py-2 text-sm text-white focus:border-[#f4d03f]"
                    >
                      {STYLE_CATEGORIES.map((style) => (
                        <option key={style} value={style} className="bg-[#101420] text-white">
                          {style === 'All' ? 'All Styles' : style}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Category Filter for Brands */}
                {activeTab === 'brands' && (
                  <div>
                    <p className="font-mono text-xs text-[#8a96ad] mb-2">Brand Category</p>
                    <div className="flex flex-wrap gap-1.5">
                      {BRAND_CATEGORIES.map((cat) => {
                        const active = selectedBrandCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedBrandCategory(cat)}
                            aria-pressed={active}
                            className={`min-h-[36px] px-2.5 rounded-lg font-mono text-xs border transition-colors ${
                              active
                                ? 'bg-[#f4d03f] text-black border-[#f4d03f] font-semibold'
                                : 'bg-black/40 text-[#b8c2d6] border-white/10 hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Saved Watchlist Toggle & Reset */}
                <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setSavedOnly((prev) => !prev)}
                    aria-pressed={savedOnly}
                    className={`min-h-[44px] w-full px-3.5 rounded-lg border font-mono text-xs flex items-center justify-between transition-colors ${
                      savedOnly
                        ? 'bg-[#f4d03f]/15 border-[#f4d03f] text-[#f4d03f]'
                        : 'bg-black/40 border-white/15 text-[#b8c2d6] hover:border-white/35 hover:text-white'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Bookmark size={14} aria-hidden="true" />
                      Saved Watchlist Only
                    </span>
                    <span className="font-semibold">{totalSaved}</span>
                  </button>

                  {(searchQuery || selectedDecade !== 'All' || selectedStyle !== 'All' || selectedBrandCategory !== 'All' || savedOnly) && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="min-h-[40px] w-full px-3 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-[#b8c2d6] hover:text-white hover:border-white/30 inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      Clear Active Filters
                    </button>
                  )}
                </div>
              </div>

              {/* Client-Side Export Box */}
              <div className="archive-panel rounded-xl p-5 space-y-3.5">
                <h2 className="font-game text-[10px] text-[#f4d03f] uppercase tracking-wider">
                  Export Archive
                </h2>
                <p className="text-xs text-[#b8c2d6] leading-relaxed">
                  Download clean offline snapshots directly in your browser.
                </p>

                <label htmlFor="export-scope" className="sr-only">
                  Export scope
                </label>
                <select
                  id="export-scope"
                  value={exportScope}
                  onChange={(e) => setExportScope(e.target.value as ExportScope)}
                  className="w-full min-h-[42px] rounded-lg bg-black/60 border border-white/15 px-3 py-2 font-mono text-xs text-white focus:border-[#f4d03f]"
                >
                  <option value="filtered" className="bg-[#101420]">
                    Current Filtered View ({activeResultCount})
                  </option>
                  <option value="saved" className="bg-[#101420]">
                    Saved Watchlist ({totalSaved})
                  </option>
                  <option value="full" className="bg-[#101420]">
                    Complete Archive ({SKATERS.length + BRANDS.length + VIDEOS.length + GAMES.length} items)
                  </option>
                </select>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => triggerDownload('json')}
                    className="min-h-[42px] px-3 rounded-lg bg-[#f4d03f] text-black font-semibold text-xs inline-flex items-center justify-center gap-1.5 hover:bg-white transition-colors"
                  >
                    <FileJson size={14} aria-hidden="true" />
                    JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerDownload('md')}
                    className="min-h-[42px] px-3 rounded-lg bg-white/5 border border-white/15 text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5 hover:border-[#f4d03f] hover:text-[#f4d03f] transition-colors"
                  >
                    <FileText size={14} aria-hidden="true" />
                    Markdown
                  </button>
                </div>
              </div>
            </aside>

            {/* Main Catalog Grid */}
            <div className="lg:col-span-9">
              {activeTab === 'skaters' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredSkaters.length > 0 ? (
                    filteredSkaters.map((skater) => {
                      const trick = getSkaterTrick(skater);
                      const saved = isBookmarked('skater', skater.id);
                      return (
                        <article
                          key={skater.id}
                          className="archive-card rounded-xl p-4 flex items-center justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEntry({ type: 'skater', data: skater });
                              addScore(500, trick);
                            }}
                            className="flex items-center gap-4 min-w-0 flex-1 text-left group"
                          >
                            <div className="w-16 h-16 rounded-lg overflow-hidden border border-white/15 bg-black/50 shrink-0">
                              <img
                                src={SKATER_IMAGES[skater.id]}
                                alt={`Portrait of ${skater.name}, ${skater.style} skateboarder (${skater.era})`}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-mono text-[11px] text-[#f4d03f] uppercase tracking-wider truncate">
                                {skater.style} · {skater.era}
                              </p>
                              <h3 className="text-lg font-bold text-white group-hover:text-[#f4d03f] transition-colors truncate">
                                {skater.name}
                              </h3>
                              <p className="font-mono text-xs text-[#8a96ad] truncate mt-0.5">
                                Signature: {trick}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-1 shrink-0">
                            <BookmarkButton
                              saved={saved}
                              label={`Bookmark ${skater.name}`}
                              onClick={() => toggleBookmark('skater', skater.id, skater.name)}
                            />
                            <button
                              type="button"
                              aria-label={`Inspect ${skater.name}`}
                              onClick={() => {
                                setSelectedEntry({ type: 'skater', data: skater });
                                addScore(500, trick);
                              }}
                              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#8a96ad] hover:text-[#f4d03f] transition-colors"
                            >
                              <ChevronRight size={18} aria-hidden="true" />
                            </button>
                          </div>
                        </article>
                      );
                    })
                  ) : (
                    <EmptyResults label="No skaters match your current search or filters." onReset={resetFilters} />
                  )}
                </div>
              )}

              {activeTab === 'brands' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredBrands.length > 0 ? (
                    filteredBrands.map((brand) => {
                      const saved = isBookmarked('brand', brand.id);
                      return (
                        <article
                          key={brand.id}
                          className="archive-card rounded-xl p-5 flex flex-col justify-between gap-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedEntry({ type: 'brand', data: brand });
                                addScore(500, 'BRAND 50-50');
                              }}
                              className="text-left group flex-1 min-w-0"
                            >
                              <p className="font-mono text-[11px] text-[#f4d03f] uppercase tracking-wider">
                                EST. {brand.founded} · {brand.category}
                              </p>
                              <h3 className="text-xl font-bold text-white group-hover:text-[#f4d03f] transition-colors mt-1">
                                {brand.name}
                              </h3>
                              <p className="font-mono text-xs text-[#8a96ad] mt-1">
                                Founders: {brand.founder}
                              </p>
                            </button>
                            <BookmarkButton
                              saved={saved}
                              label={`Bookmark ${brand.name}`}
                              onClick={() => toggleBookmark('brand', brand.id, brand.name)}
                            />
                          </div>
                          <p className="text-sm text-[#b8c2d6] leading-relaxed line-clamp-2">
                            {brand.description}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEntry({ type: 'brand', data: brand });
                              addScore(500, 'BRAND 50-50');
                            }}
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#f4d03f] hover:text-white self-start transition-colors"
                          >
                            Read brand history <ChevronRight size={14} aria-hidden="true" />
                          </button>
                        </article>
                      );
                    })
                  ) : (
                    <EmptyResults label="No brands match your current search or filters." onReset={resetFilters} />
                  )}
                </div>
              )}

              {activeTab === 'videos' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredVideos.length > 0 ? (
                    filteredVideos.map((video) => {
                      const saved = isBookmarked('video', video.id);
                      return (
                        <article
                          key={video.id}
                          className="archive-card rounded-xl p-5 flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-start justify-between gap-3">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedEntry({ type: 'video', data: video });
                                  addScore(600, 'TAPE INSPECT');
                                }}
                                className="text-left group flex-1 min-w-0"
                              >
                                <p className="font-mono text-[11px] text-[#f4d03f] uppercase tracking-wider">
                                  {video.brand} · {video.year}
                                </p>
                                <h3 className="text-xl font-bold text-white group-hover:text-[#f4d03f] transition-colors mt-0.5">
                                  {video.title}
                                </h3>
                                <p className="font-mono text-xs text-[#8a96ad] mt-1">
                                  Dir. {video.director}
                                </p>
                              </button>
                              <BookmarkButton
                                saved={saved}
                                label={`Bookmark ${video.title}`}
                                onClick={() => toggleBookmark('video', video.id, video.title)}
                              />
                            </div>

                            <p className="text-sm text-[#b8c2d6] leading-relaxed">
                              {video.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {video.skaters.slice(0, 4).map((skaterName) => (
                                <button
                                  key={skaterName}
                                  type="button"
                                  onClick={() => inspectByName(skaterName)}
                                  className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 font-mono text-[11px] text-[#b8c2d6] hover:border-[#f4d03f] hover:text-[#f4d03f] transition-colors"
                                >
                                  {skaterName}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedEntry({ type: 'video', data: video });
                                addScore(600, 'TAPE INSPECT');
                              }}
                              className="min-h-[42px] px-3 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold text-white hover:border-[#f4d03f] hover:text-[#f4d03f] transition-colors"
                            >
                              Archive Notes
                            </button>
                            <a
                              href={video.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => addScore(1000, 'VIDEO WATCH')}
                              className="min-h-[42px] px-3 rounded-lg bg-[#f4d03f] text-black text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-white transition-colors"
                            >
                              Watch Search
                              <ExternalLink size={13} aria-hidden="true" />
                            </a>
                          </div>
                        </article>
                      );
                    })
                  ) : (
                    <EmptyResults label="No skate videos match your current search or filters." onReset={resetFilters} />
                  )}
                </div>
              )}

              {activeTab === 'games' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredGames.length > 0 ? (
                    filteredGames.map((game) => {
                      const saved = isBookmarked('game', game.id);
                      return (
                        <article
                          key={game.id}
                          className="archive-card rounded-xl p-4 flex items-center justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEntry({ type: 'game', data: game });
                              addScore(500, 'GAME REVERT');
                            }}
                            className="flex items-center gap-4 min-w-0 flex-1 text-left group"
                          >
                            {game.logo && (
                              <div className="w-16 h-20 rounded-lg overflow-hidden border border-white/15 bg-black/50 shrink-0">
                                <img
                                  src={game.logo}
                                  alt={`Cover art for ${game.title} (${game.year})`}
                                  loading="lazy"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="font-mono text-[11px] text-[#f4d03f] uppercase tracking-wider">
                                {game.year} · {game.platform}
                              </p>
                              <h3 className="text-lg font-bold text-white group-hover:text-[#f4d03f] transition-colors">
                                {game.title}
                              </h3>
                              <p className="text-xs text-[#b8c2d6] line-clamp-2 mt-1">
                                {game.description}
                              </p>
                            </div>
                          </button>

                          <BookmarkButton
                            saved={saved}
                            label={`Bookmark ${game.title}`}
                            onClick={() => toggleBookmark('game', game.id, game.title)}
                          />
                        </article>
                      );
                    })
                  ) : (
                    <EmptyResults label="No skateboarding games match your current search or filters." onReset={resetFilters} />
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedEntry(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="archive-detail-title"
              onClick={(e) => e.stopPropagation()}
              className="bg-[#101420] border border-white/15 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/40">
                <span className="font-mono text-xs uppercase tracking-wider text-[#f4d03f]">
                  {selectedEntry.type} ARCHIVE RECORD
                </span>
                <div className="flex items-center gap-2">
                  <BookmarkButton
                    saved={isBookmarked(selectedEntry.type, selectedEntry.data.id)}
                    label="Toggle watchlist bookmark"
                    onClick={() =>
                      toggleBookmark(
                        selectedEntry.type,
                        selectedEntry.data.id,
                        'name' in selectedEntry.data ? selectedEntry.data.name : selectedEntry.data.title
                      )
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedEntry(null)}
                    aria-label="Close archive record"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center text-[#b8c2d6] hover:text-white hover:border-white/35"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
                {selectedEntry.type === 'skater' && (
                  <>
                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                      <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-xl overflow-hidden border border-white/15 bg-black/50 shrink-0">
                        <img
                          src={SKATER_IMAGES[selectedEntry.data.id]}
                          alt={`Portrait of ${selectedEntry.data.name}, ${selectedEntry.data.style} skateboarder`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-3">
                        <h2 id="archive-detail-title" className="text-3xl font-bold text-white">
                          {selectedEntry.data.name}
                        </h2>
                        <div className="flex flex-wrap gap-2 font-mono text-xs">
                          <span className="px-2.5 py-1 rounded-md bg-[#f4d03f]/15 text-[#f4d03f] border border-[#f4d03f]/30">
                            {selectedEntry.data.era}
                          </span>
                          <span className="px-2.5 py-1 rounded-md bg-white/5 text-[#b8c2d6] border border-white/10">
                            {selectedEntry.data.style}
                          </span>
                          <span className="px-2.5 py-1 rounded-md bg-white/5 text-white border border-white/10">
                            Trick: {getSkaterTrick(selectedEntry.data)}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-[#b8c2d6] leading-relaxed">
                          {selectedEntry.data.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#f4d03f]">
                        Notable Video Appearances
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedEntry.data.notableVideos.map((vid) => (
                          <button
                            key={vid}
                            type="button"
                            onClick={() => inspectByName(vid)}
                            className="min-h-[38px] px-3.5 rounded-lg bg-black/45 border border-white/15 font-mono text-xs text-white hover:border-[#f4d03f] hover:text-[#f4d03f] transition-colors"
                          >
                            {vid}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {selectedEntry.type === 'brand' && (
                  <div className="space-y-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#f4d03f]">
                        EST. {selectedEntry.data.founded} · {selectedEntry.data.category}
                      </p>
                      <h2 id="archive-detail-title" className="text-3xl font-bold text-white mt-1">
                        {selectedEntry.data.name}
                      </h2>
                      <p className="font-mono text-sm text-[#8a96ad] mt-1">
                        Founded by {selectedEntry.data.founder}
                      </p>
                    </div>
                    <p className="text-base text-[#b8c2d6] leading-relaxed">
                      {selectedEntry.data.description}
                    </p>
                  </div>
                )}

                {selectedEntry.type === 'video' && (
                  <div className="space-y-5">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#f4d03f]">
                        {selectedEntry.data.brand} · {selectedEntry.data.year} · DIR. {selectedEntry.data.director}
                      </p>
                      <h2 id="archive-detail-title" className="text-3xl font-bold text-white mt-1">
                        {selectedEntry.data.title}
                      </h2>
                    </div>
                    <p className="text-base text-[#b8c2d6] leading-relaxed">
                      {selectedEntry.data.description}
                    </p>
                    <div className="space-y-2">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#f4d03f]">
                        Featured Skaters
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedEntry.data.skaters.map((name) => (
                          <button
                            key={name}
                            type="button"
                            onClick={() => inspectByName(name)}
                            className="min-h-[38px] px-3.5 rounded-lg bg-black/45 border border-white/15 font-mono text-xs text-white hover:border-[#f4d03f] hover:text-[#f4d03f] transition-colors"
                          >
                            {name}
                          </button>
                        ))}
                      </div>
                    </div>
                    <a
                      href={selectedEntry.data.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => addScore(1000, 'VIDEO WATCH')}
                      className="min-h-[46px] w-full rounded-xl bg-[#f4d03f] text-black font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-white transition-colors"
                    >
                      <VideoIcon size={17} aria-hidden="true" />
                      Find Full Tape on YouTube
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </div>
                )}

                {selectedEntry.type === 'game' && (
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    {selectedEntry.data.logo && (
                      <div className="w-32 h-40 rounded-xl overflow-hidden border border-white/15 bg-black/50 shrink-0">
                        <img
                          src={selectedEntry.data.logo}
                          alt={`Box art for ${selectedEntry.data.title} (${selectedEntry.data.year})`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="space-y-3">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#f4d03f]">
                        {selectedEntry.data.year} · {selectedEntry.data.platform}
                      </p>
                      <h2 id="archive-detail-title" className="text-3xl font-bold text-white">
                        {selectedEntry.data.title}
                      </h2>
                      <p className="text-base text-[#b8c2d6] leading-relaxed">
                        {selectedEntry.data.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Clean Open-Access Attribution & Support Footer */}
      <footer className="border-t border-white/10 bg-[#06080d] mt-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-white">
                Engineered by{' '}
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f4d03f] hover:underline"
                >
                  Neal Frazier Tech (@1nc0gn30)
                </a>{' '}
                •{' '}
                <a
                  href={NULLAI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#b8c2d6] hover:text-white hover:underline"
                >
                  NullAI Platform
                </a>
              </p>
              <p className="text-xs text-[#8a96ad]">
                100% free &amp; open-access educational skateboarding archive. Runs entirely client-side with zero paywalls.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={STRIPE_COFFEE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-lg bg-[#f4d03f] text-black font-semibold text-xs hover:bg-white transition-colors"
              >
                <Coffee size={15} aria-hidden="true" />
                Buy Us a Coffee
              </a>

              <a
                href={`solana:${SOLANA_WALLET}`}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-lg bg-white/5 border border-white/15 font-mono text-xs text-[#b8c2d6] hover:border-[#f4d03f] hover:text-white transition-colors"
                title={`Solana tip address: ${SOLANA_WALLET}`}
              >
                SOL: {SOLANA_WALLET.slice(0, 6)}…{SOLANA_WALLET.slice(-4)}
              </a>

              <button
                type="button"
                onClick={handleCopySolana}
                aria-label="Copy Solana tip wallet address"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3 rounded-lg bg-white/5 border border-white/15 font-mono text-xs text-[#b8c2d6] hover:border-[#f4d03f] hover:text-white transition-colors"
              >
                {copiedSolana ? <Check size={14} className="text-[#22c55e]" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copiedSolana ? 'Copied' : 'Copy SOL'}</span>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-[#8a96ad]">
            <span>
              Source:{' '}
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline decoration-white/25"
              >
                github.com/1nc0gn30/skate-archive-heaven
              </a>
            </span>
            <span>Solana Tip: {SOLANA_WALLET}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavTab({
  active,
  onClick,
  label,
  count,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count?: number;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors shrink-0 ${
        active
          ? 'bg-[#f4d03f] text-black border-[#f4d03f]'
          : 'bg-transparent text-[#b8c2d6] border-transparent hover:bg-white/5 hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
      {typeof count === 'number' && (
        <span className={`font-mono text-[10px] ${active ? 'text-black/75' : 'text-[#8a96ad]'}`}>
          {count}
        </span>
      )}
    </button>
  );
}

function BookmarkButton({
  saved,
  label,
  onClick,
}: {
  saved: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={saved}
      className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors shrink-0 ${
        saved
          ? 'bg-[#f4d03f]/15 border-[#f4d03f] text-[#f4d03f]'
          : 'bg-white/5 border-white/10 text-[#8a96ad] hover:text-white hover:border-white/30'
      }`}
    >
      <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
    </button>
  );
}

function EmptyResults({ label, onReset }: { label: string; onReset: () => void }) {
  return (
    <div className="archive-panel rounded-xl p-10 text-center md:col-span-2 space-y-4">
      <p className="text-base text-[#b8c2d6]">{label}</p>
      <button
        type="button"
        onClick={onReset}
        className="min-h-[44px] px-5 rounded-lg bg-[#f4d03f] text-black font-semibold text-sm hover:bg-white transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
}
