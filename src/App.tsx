import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Shield, 
  Video as VideoIcon, 
  ChevronRight, 
  X,
  Volume2,
  Gamepad2,
  SkipForward,
  Music
} from 'lucide-react';
import { SKATERS, BRANDS, VIDEOS, GAMES, SOUNDTRACK, Video, Game, SKATER_IMAGES, getSkaterTrick } from './data';

type Tab = 'skaters' | 'brands' | 'videos' | 'games';
type ArchiveItem = {
  id: string;
  description: string;
  name?: string;
  title?: string;
  era?: string;
  founded?: string;
  year?: string;
  style?: string;
  founder?: string;
  platform?: string;
  notableVideos?: string[];
  logo?: string;
  url?: string;
  link?: string;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('skaters');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null);
  const [score, setScore] = useState(0);
  const [specialMeter, setSpecialMeter] = useState(0);
  const [isSpecial, setIsSpecial] = useState(false);
  const [combo, setCombo] = useState<string[]>([]);
  const comboTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Music State
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  // Sound effect simulation visual
  const [showFlash, setShowFlash] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [trickNotify, setTrickNotify] = useState<string | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
    const mouse = { x: 0, y: 0 };
    const gyro = { x: 0, y: 0 };

    const commit = () => {
      setEyeOffset({
        x: clamp(mouse.x + gyro.x, -8, 8),
        y: clamp(mouse.y + gyro.y, -8, 8)
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      mouse.x = x * 6;
      mouse.y = y * 6;
      commit();
    };

    const onPointerLeave = () => {
      mouse.x = 0;
      mouse.y = 0;
      commit();
    };

    const onDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (typeof event.gamma !== 'number' || typeof event.beta !== 'number') {
        return;
      }
      gyro.x = clamp((event.gamma / 45) * 4, -4, 4);
      gyro.y = clamp((event.beta / 45) * 3, -3, 3);
      commit();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('deviceorientation', onDeviceOrientation);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('deviceorientation', onDeviceOrientation);
    };
  }, []);

  useEffect(() => {
    if (specialMeter >= 100) {
      setIsSpecial(true);
      addScore(10000, "SPECIAL ACTIVATED!");
      // Auto-reset special after some time
      const timer = setTimeout(() => {
        setIsSpecial(false);
        setSpecialMeter(0);
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [specialMeter]);

  useEffect(() => {
    return () => {
      if (comboTimeout.current) {
        clearTimeout(comboTimeout.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedItem) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const addScore = (points: number, trickName: string) => {
    setScore(prev => prev + points);
    setSpecialMeter(prev => Math.min(100, prev + 12));
    setCombo(prev => [...prev, trickName].slice(-5));
    setTrickNotify(trickName);
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 100);
    setTimeout(() => setTrickNotify(null), 1000);

    if (comboTimeout.current) clearTimeout(comboTimeout.current);
    comboTimeout.current = setTimeout(() => {
      setCombo([]);
    }, 2500);
  };

  const filteredSkaters = useMemo(() => 
    SKATERS.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery]
  );

  const filteredBrands = useMemo(() => 
    BRANDS.filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery]
  );

  const filteredVideos = useMemo(() => 
    VIDEOS.filter(v => v.title.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery]
  );

  const filteredGames = useMemo(() => 
    GAMES.filter(g => g.title.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery]
  );

  return (
    <div
      className={`min-h-screen bg-[#000] text-[#fff] font-game selection:bg-[#f4d03f] selection:text-[#000] relative overflow-x-hidden ${isSpecial ? 'crt-flicker' : ''}`}
      style={{ '--eye-x': `${eyeOffset.x}px`, '--eye-y': `${eyeOffset.y}px` } as React.CSSProperties}
    >
      <AnimatePresence>
        {showSplash && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="eyeball-logo mb-8"
            >
              <div className="eyeball-iris">
                <div className="eyeball-pupil" />
              </div>
            </motion.div>
            <motion.img 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              src="/images/ui/neversoft-logo-splash.png" 
              alt="Neversoft" 
              className="h-24 md:h-32 grayscale invert"
              referrerPolicy="no-referrer"
            />
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 text-[#f4d03f] font-game tracking-[0.5em] text-sm animate-pulse"
            >
              LOADING ARCHIVE...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CRT Overlay */}
      <div className="crt-overlay" />
      <div className="scanline-anim" />
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20 animate-gradient-slow" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[url('/images/ui/carbon-fibre.png')] opacity-20" />
        </div>
        {isSpecial && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-yellow-500/10 mix-blend-overlay animate-pulse"
          />
        )}
      </div>
      
      {/* Neversoft Watermark */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-0 flex items-center justify-center overflow-hidden">
        <img 
          src="/images/ui/neversoft-logo.png" 
          alt="" 
          className="w-[150%] grayscale invert rotate-12"
          referrerPolicy="no-referrer"
        />
      </div>
      
      {/* Hidden Audio */}
      <audio 
        ref={audioRef}
        src={SOUNDTRACK[currentTrackIndex].url}
        onEnded={() => setCurrentTrackIndex(prev => (prev + 1) % SOUNDTRACK.length)}
        loop={false}
      />
      
      {/* Flash Effect */}
      {showFlash && <div className="fixed inset-0 bg-white/10 z-[10000] pointer-events-none" />}

      {/* Modern Navbar & HUD */}
      <nav className="fixed top-0 left-0 w-full z-[150] flex flex-col">
        {/* HUD Bar - Modern Glassmorphism */}
        <div className="bg-black/60 backdrop-blur-md border-b border-white/5 h-10 md:h-12 flex items-center px-4 md:px-6">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            {/* Left: Tapes */}
            <div className="flex items-center gap-3">
              <span className="text-[8px] font-game text-white/40 hidden sm:inline">SECRET TAPES</span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map(i => (
                  <TooltipLabel
                    key={i} 
                    label={`${i * 10000} PTS`}
                  >
                    <div className={`cassette-tape-mini ${score >= i * 10000 ? 'collected' : ''}`} />
                  </TooltipLabel>
                ))}
              </div>
            </div>

            {/* Center: Special Meter */}
            <div className="flex-1 max-w-[150px] md:max-w-[300px] mx-4">
              <div className={`w-full h-3 md:h-4 border border-white/20 bg-black/40 relative overflow-hidden rounded-full ${isSpecial ? 'special-meter-glow' : ''}`}>
                <motion.div 
                  className={`h-full ${isSpecial ? 'bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 animate-pulse' : 'bg-[#f4d03f]'}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${specialMeter}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-[6px] md:text-[8px] font-game ${isSpecial ? 'text-black' : 'text-white'} drop-shadow-md`}>
                    {isSpecial ? 'S P E C I A L' : 'METER'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Score */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-[8px] font-game text-[#f4d03f] mr-2 hidden sm:inline">SCORE</span>
                <span className="text-sm md:text-xl font-game tracking-tighter text-[#f4d03f]">{score.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="bg-black/90 border-b-2 border-[#f4d03f]/50 backdrop-blur-xl h-16 md:h-20 flex items-center px-4 md:px-6">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="eyeball-logo scale-75 md:scale-90 origin-center">
                <div className="eyeball-iris">
                  <div className="eyeball-pupil" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-game text-[10px] md:text-xs italic tracking-tighter text-[#f4d03f] leading-none">SKATE ARCHIVE</span>
                <span className="text-[8px] font-game text-white/40">NEVERSOFT LEGACY</span>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center gap-1">
              <NavTab active={activeTab === 'skaters'} onClick={() => setActiveTab('skaters')} label="SKATERS" icon={<Users size={14} />} />
              <NavTab active={activeTab === 'brands'} onClick={() => setActiveTab('brands')} label="BRANDS" icon={<Shield size={14} />} />
              <NavTab active={activeTab === 'videos'} onClick={() => setActiveTab('videos')} label="VIDEOS" icon={<VideoIcon size={14} />} />
              <NavTab active={activeTab === 'games'} onClick={() => setActiveTab('games')} label="GAMES" icon={<Gamepad2 size={14} />} />
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col items-end mr-4">
                <p className="text-[8px] font-game text-white/40">NOW PLAYING</p>
                <p className="text-[10px] font-game text-[#f4d03f] truncate max-w-[120px]">
                  {SOUNDTRACK[currentTrackIndex].title} - {SOUNDTRACK[currentTrackIndex].artist}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label={isPlaying ? 'Mute soundtrack' : 'Play soundtrack'}
                aria-pressed={isPlaying}
                className={`p-2 rounded-full border-2 transition-all ${isPlaying ? 'border-[#f4d03f] text-[#f4d03f] bg-[#f4d03f]/10' : 'border-white/20 text-white/50 hover:border-white hover:text-white'}`}
              >
                {isPlaying ? <Volume2 size={18} /> : <Music size={18} />}
              </button>
              <button
                type="button"
                onClick={() => setCurrentTrackIndex(prev => (prev + 1) % SOUNDTRACK.length)}
                aria-label="Skip soundtrack track"
                className="p-2 text-white/50 hover:text-white transition-colors"
              >
                <SkipForward size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Tabs - Modern Style */}
        <div className="lg:hidden bg-white/5 border-t border-white/10 overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-center gap-1 h-12 px-4">
            <NavTab active={activeTab === 'skaters'} onClick={() => setActiveTab('skaters')} label="SKATERS" icon={<Users size={12} />} />
            <NavTab active={activeTab === 'brands'} onClick={() => setActiveTab('brands')} label="BRANDS" icon={<Shield size={12} />} />
            <NavTab active={activeTab === 'videos'} onClick={() => setActiveTab('videos')} label="VIDEOS" icon={<VideoIcon size={12} />} />
            <NavTab active={activeTab === 'games'} onClick={() => setActiveTab('games')} label="GAMES" icon={<Gamepad2 size={12} />} />
          </div>
        </div>
      </nav>

      {/* Trick Notification */}
      <AnimatePresence>
        {trickNotify && (
          <motion.div 
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1.2, opacity: 1, y: 0 }}
            exit={{ scale: 1.5, opacity: 0 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1000] pointer-events-none"
          >
            <h2 className="text-4xl md:text-7xl font-game italic text-[#f4d03f] drop-shadow-[0_0_20px_rgba(244,208,63,0.8)] uppercase">
              {trickNotify}
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Combo List */}
      <div className="fixed top-44 md:top-52 left-6 z-[100] pointer-events-none">
        <AnimatePresence>
          {combo.length > 0 && (
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              className="space-y-1"
            >
              {combo.map((c, i) => (
                <p key={i} className="text-sm md:text-lg font-game text-[#2ecc71] italic drop-shadow-lg">+{c}</p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Game Menu Layout */}
      <main className="pt-56 md:pt-64 pb-28 px-6 max-w-7xl mx-auto relative z-10" id="main-content">
        <header className="mb-12 text-center relative">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none select-none">
            <img 
              src="/images/ui/neversoft-logo.png" 
              alt="Neversoft" 
              className="h-32 grayscale invert"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-4 inline-block"
          >
            <img 
              src="/images/ui/thps-1-plus-2-logo.png" 
              alt="THPS Logo" 
              className="h-24 md:h-32 drop-shadow-[0_0_15px_rgba(244,208,63,0.5)]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.h1 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-2xl md:text-4xl font-game italic text-[#f4d03f] drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-4 uppercase tracking-widest"
          >
            {activeTab} DATABASE
          </motion.h1>
          <div className="md:hidden flex justify-center gap-2 flex-wrap">
            <TabButton active={activeTab === 'skaters'} onClick={() => { setActiveTab('skaters'); addScore(100, "MENU OLLIE"); }} label="SKATERS" />
            <TabButton active={activeTab === 'brands'} onClick={() => { setActiveTab('brands'); addScore(100, "BRAND GRIND"); }} label="BRANDS" />
            <TabButton active={activeTab === 'videos'} onClick={() => { setActiveTab('videos'); addScore(100, "VIDEO MANUAL"); }} label="VIDEOS" />
            <TabButton active={activeTab === 'games'} onClick={() => { setActiveTab('games'); addScore(100, "GAME REVERT"); }} label="GAMES" />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Side: Search/Filter */}
          <div className="lg:col-span-1 space-y-6">
            <div className="ps-border bg-[#1a1a2e] p-4">
              <p className="text-[10px] font-game text-[#f4d03f] mb-4 uppercase">Filter Archive</p>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="TYPE HERE..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label={`Search ${activeTab}`}
                  autoComplete="off"
                  className="w-full bg-black border-2 border-white p-2 font-mono text-xl focus:outline-none focus:border-[#f4d03f]"
                />
              </div>
            </div>

            <div className="ps-border bg-[#1a1a2e] p-4 hidden lg:block">
              <p className="text-[10px] font-game text-[#f4d03f] mb-4 uppercase">Stats</p>
              <div className="space-y-4">
                <StatBar label="HISTORY" value={85} />
                <StatBar label="STYLE" value={95} />
                <StatBar label="LEGACY" value={100} />
                <StatBar label="GNARLY" value={90} />
              </div>
            </div>
          </div>

          {/* Right Side: Content Grid */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeTab === 'skaters' && (
                <motion.div 
                  key="skaters"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {filteredSkaters.length > 0 ? (
                    filteredSkaters.map(skater => {
                      const skaterTrick = getSkaterTrick(skater);
                      return (
                        <RetroCard 
                          key={skater.id} 
                          title={skater.name} 
                          subtitle={skater.era} 
                          tag={skater.style}
                          meta={skaterTrick}
                          image={SKATER_IMAGES[skater.id]}
                          onClick={() => {
                            setSelectedItem({ ...skater, logo: SKATER_IMAGES[skater.id] });
                            addScore(500, skaterTrick);
                          }} 
                        />
                      );
                    })
                  ) : (
                    <NoResultsCard label="No skaters matched your search." />
                  )}
                </motion.div>
              )}

              {activeTab === 'brands' && (
                <motion.div 
                  key="brands"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {filteredBrands.length > 0 ? (
                    filteredBrands.map(brand => (
                      <RetroCard 
                        key={brand.id} 
                        title={brand.name} 
                        subtitle={`EST. ${brand.founded}`} 
                        tag="BRAND"
                        onClick={() => { setSelectedItem(brand); addScore(500, "BRAND 50-50"); }} 
                      />
                    ))
                  ) : (
                    <NoResultsCard label="No brands matched your search." />
                  )}
                </motion.div>
              )}

              {activeTab === 'videos' && (
                <motion.div 
                  key="videos"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {filteredVideos.length > 0 ? (
                    filteredVideos.map(video => (
                      <RetroVideoCard 
                        key={video.id} 
                        video={video} 
                        onWatch={() => addScore(1000, "VIDEO WATCH")}
                      />
                    ))
                  ) : (
                    <NoResultsCard label="No videos matched your search." />
                  )}
                </motion.div>
              )}

              {activeTab === 'games' && (
                <motion.div 
                  key="games"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {filteredGames.length > 0 ? (
                    filteredGames.map(game => (
                      <RetroGameCard 
                        key={game.id} 
                        game={game}
                        onClick={() => { setSelectedItem(game); addScore(500, "GAME REVERT"); }} 
                      />
                    ))
                  ) : (
                    <NoResultsCard label="No games matched your search." />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="archive-detail-title"
              onClick={(event) => event.stopPropagation()}
              className="bg-black/40 border border-white/10 w-full max-w-3xl shadow-2xl rounded-2xl overflow-hidden backdrop-blur-2xl"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#f4d03f] animate-pulse" />
                  <h2 className="font-game text-[10px] md:text-xs tracking-widest text-white/60 uppercase">ARCHIVE DATA // 0x{Math.floor(Math.random() * 1000).toString(16).toUpperCase()}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)} 
                  aria-label="Close details dialog"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-6 md:p-10 max-h-[70vh] overflow-y-auto no-scrollbar">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 mb-10">
                  <div className="w-full md:w-2/5 aspect-square rounded-xl overflow-hidden border border-white/10 bg-black/40 group relative flex items-center justify-center">
                    {selectedItem.logo ? (
                      <img 
                        src={selectedItem.logo} 
                        alt={selectedItem.title || selectedItem.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-white/20 group-hover:text-[#f4d03f] transition-colors">
                        {selectedItem.style ? <Users size={64} /> : selectedItem.founded ? <Shield size={64} /> : <VideoIcon size={64} />}
                        <p className="mt-4 font-game text-[8px] uppercase tracking-widest opacity-50">NO VISUAL DATA</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <motion.h3 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      id="archive-detail-title"
                      className="text-4xl md:text-6xl font-game text-[#f4d03f] mb-4 tracking-tighter leading-none"
                    >
                      {selectedItem.name || selectedItem.title}
                    </motion.h3>
                    
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                        <p className="text-[7px] font-game text-white/40 mb-0.5">ERA / EST</p>
                        <p className="font-mono text-sm text-white">{selectedItem.era || selectedItem.founded || selectedItem.year}</p>
                      </div>
                      <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                        <p className="text-[7px] font-game text-white/40 mb-0.5">STYLE / PLATFORM</p>
                        <p className="font-mono text-sm text-white">{selectedItem.style || selectedItem.founder || selectedItem.platform}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <p className="font-mono text-xl md:text-2xl leading-relaxed text-white/80">
                      {selectedItem.description}
                    </p>
                  </div>

                  {selectedItem.notableVideos && (
                    <div className="space-y-4">
                      <p className="text-[8px] font-game text-[#f4d03f] tracking-widest">VIDEO APPEARANCES</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedItem.notableVideos.map((v: string) => (
                          <span key={v} className="px-4 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-sm text-white/60 hover:text-white hover:border-white/30 transition-all cursor-default">
                            {v}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedItem.url || selectedItem.link ? (
                    <div className="pt-4">
                      <a
                        href={selectedItem.url || selectedItem.link || '#'}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full py-4 rounded-xl bg-[#f4d03f] text-black font-game text-sm flex items-center justify-center gap-3 hover:bg-white transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(244,208,63,0.3)]"
                      >
                        <VideoIcon size={20} />
                        WATCH VIDEO
                      </a>
                    </div>
                  ) : selectedItem.platform ? (
                    <div className="pt-4">
                      <button
                        type="button"
                        className="w-full py-4 rounded-xl bg-[#f4d03f] text-black font-game text-sm flex items-center justify-center gap-3 hover:bg-white transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(244,208,63,0.3)]"
                        onClick={() => addScore(2000, "GAME LAUNCHED")}
                      >
                        <Gamepad2 size={20} />
                        PLAY GAME
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
              
              <div className="p-6 border-t border-white/10 bg-white/5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-8 py-3 rounded-full border border-white/20 font-game text-[10px] text-white/60 hover:text-white hover:border-white transition-all"
                >
                  CLOSE DATA
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer / Branding */}
      <footer className="fixed bottom-0 left-0 w-full p-4 bg-black/90 border-t border-white/5 z-50 flex justify-between items-center backdrop-blur-md">
        <div className="flex gap-4 items-center">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 bg-red-500 rounded-full border border-white/20" />
            <div className="w-3 h-3 bg-blue-500 rounded-full border border-white/20" />
            <div className="w-3 h-3 bg-green-500 rounded-full border border-white/20" />
            <div className="w-3 h-3 bg-yellow-500 rounded-full border border-white/20" />
          </div>
          <p className="text-[8px] font-game text-white/20 tracking-widest">NEVERSOFT LEGACY // EST. 1994</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[8px] font-game text-white/40 uppercase">SYSTEM ONLINE</span>
          </div>
          <div className="text-[8px] font-game text-white/20">
            © 2026 SKATE ARCHIVE
          </div>
        </div>
      </footer>
    </div>
  );
}

function TooltipLabel({ label, children }: { label: string, children: React.ReactNode }) {
  return (
    <span className="tooltip-wrap">
      {children}
      <span className="tooltip-bubble" role="tooltip">
        {label}
      </span>
    </span>
  );
}

function NavTab({ active, onClick, label, icon }: { active: boolean, onClick: () => void, label: string, icon: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-2 px-4 py-2 font-game text-[10px] transition-all relative ${
        active ? 'text-[#f4d03f]' : 'text-white/60 hover:text-white'
      }`}
    >
      {icon}
      {label}
      {active && (
        <motion.div 
          layoutId="activeNav"
          className="absolute bottom-[-16px] left-0 w-full h-1 bg-[#f4d03f]"
        />
      )}
    </button>
  );
}

function TabButton({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-6 py-3 font-game text-[10px] transition-all ${
        active 
          ? 'bg-[#f4d03f] text-black scale-110 shadow-[4px_4px_0px_#000]' 
          : 'bg-[#333] text-white hover:bg-[#555]'
      }`}
    >
      {label}
    </button>
  );
}

function RetroGameCard({ game, onClick }: { game: Game, onClick: () => void }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick();
        }
      }}
      role="button"
      tabIndex={0}
      className="modern-card p-4 cursor-pointer group flex gap-4 items-center rounded-lg overflow-hidden"
    >
      {game.logo && (
        <div className="w-20 h-24 flex-shrink-0 bg-black/40 p-1 border border-white/10 rounded overflow-hidden">
          <img 
            src={game.logo} 
            alt={game.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
      <div className="flex-1">
        <p className="text-[8px] font-game text-[#f4d03f] mb-1">GAME</p>
        <h3 className="text-lg md:text-xl font-game tracking-tighter group-hover:text-[#f4d03f] transition-colors">{game.title}</h3>
        <p className="font-mono text-sm md:text-lg text-white/40">{game.year} | {game.platform}</p>
      </div>
      <ChevronRight size={20} className="text-white/20 group-hover:text-[#f4d03f] group-hover:translate-x-1 transition-all" />
    </motion.div>
  );
}

function RetroCard({ title, subtitle, tag, onClick, image, meta }: { title: string, subtitle: string, tag: string, onClick: () => void, image?: string, meta?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick();
        }
      }}
      role="button"
      tabIndex={0}
      className="modern-card p-4 cursor-pointer group flex justify-between items-center rounded-lg"
    >
      <div className="flex items-center gap-4 min-w-0">
        {image ? (
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden border border-white/10 bg-black/30 flex-shrink-0">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        ) : null}
        <div className="min-w-0">
          <p className="text-[8px] font-game text-[#f4d03f] mb-1">{tag}</p>
          <h3 className="text-lg md:text-xl font-game tracking-tighter group-hover:text-[#f4d03f] transition-colors truncate">{title}</h3>
          <p className="font-mono text-sm md:text-lg text-white/40 truncate">{subtitle}</p>
          {meta ? <p className="font-mono text-[11px] md:text-xs text-white/60 truncate mt-1">TRICK: {meta}</p> : null}
        </div>
      </div>
      <ChevronRight size={20} className="text-white/20 group-hover:text-[#f4d03f] group-hover:translate-x-1 transition-all" />
    </motion.div>
  );
}

function RetroVideoCard({ video, onWatch }: { video: Video, onWatch: () => void }) {
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${video.title} ${video.brand} skate video`
  )}`;

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="modern-card p-6 cursor-pointer group rounded-xl flex flex-col justify-between"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-[8px] font-game text-[#f4d03f] mb-1 uppercase tracking-widest">{video.brand}</p>
          <h3 className="text-xl md:text-2xl font-game tracking-tighter group-hover:text-[#f4d03f] transition-colors leading-none">{video.title}</h3>
          <p className="font-mono text-sm text-white/40 mt-1">{video.year}</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#f4d03f]/50 transition-colors">
          <VideoIcon size={18} className="text-white/20 group-hover:text-[#f4d03f]" />
        </div>
      </div>
      
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {video.skaters.slice(0, 3).map(s => (
            <span key={s} className="text-[10px] font-mono bg-white/5 px-2 py-1 rounded border border-white/10 text-white/60">
              {s}
            </span>
          ))}
          {video.skaters.length > 3 && <span className="text-[10px] font-mono text-white/30 self-center">+{video.skaters.length - 3} MORE</span>}
        </div>
      </div>

      <a 
        href={youtubeSearchUrl}
        target="_blank" 
        rel="noopener noreferrer"
        onClick={(e) => { e.stopPropagation(); onWatch(); }}
        className="w-full py-3 rounded-lg bg-white/5 border border-white/10 text-white/60 font-game text-[10px] text-center hover:bg-[#f4d03f] hover:text-black hover:border-[#f4d03f] transition-all tracking-widest"
      >
        PLAY TAPE
      </a>
    </motion.div>
  );
}

function NoResultsCard({ label }: { label: string }) {
  return (
    <div className="modern-card rounded-lg p-6 md:p-8 text-center text-white/70 md:col-span-2">
      <p className="text-sm md:text-base font-mono">{label}</p>
    </div>
  );
}

function StatBar({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-[8px] font-game">{label}</span>
        <span className="text-[8px] font-game">{value}</span>
      </div>
      <div className="h-2 bg-black border border-white">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className="h-full bg-[#f4d03f]"
        />
      </div>
    </div>
  );
}
