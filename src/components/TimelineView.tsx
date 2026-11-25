import React from 'react';
import { Calendar, Compass, Film, Gamepad2, Lightbulb, Trophy, ArrowUpRight } from 'lucide-react';
import { DECADES, type Decade, type TimelineCategory, type TimelineEvent } from '../data-history';

const TIMELINE_CATEGORIES: Array<TimelineCategory | 'All'> = [
  'All',
  'Innovation',
  'Culture',
  'Video',
  'Competition',
  'Games',
];

function categoryIcon(category: TimelineCategory) {
  switch (category) {
    case 'Innovation':
      return <Lightbulb size={14} aria-hidden="true" />;
    case 'Video':
      return <Film size={14} aria-hidden="true" />;
    case 'Competition':
      return <Trophy size={14} aria-hidden="true" />;
    case 'Games':
      return <Gamepad2 size={14} aria-hidden="true" />;
    default:
      return <Compass size={14} aria-hidden="true" />;
  }
}

interface TimelineViewProps {
  events: TimelineEvent[];
  totalEvents: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedDecade: Decade | 'All';
  onSelectDecade: (decade: Decade | 'All') => void;
  selectedCategory: TimelineCategory | 'All';
  onSelectCategory: (category: TimelineCategory | 'All') => void;
  onInspectRelatedName: (name: string) => void;
}

export function TimelineView({
  events,
  totalEvents,
  searchQuery,
  onSearchChange,
  selectedDecade,
  onSelectDecade,
  selectedCategory,
  onSelectCategory,
  onInspectRelatedName,
}: TimelineViewProps) {
  return (
    <section aria-label="Skateboarding History Timeline" className="space-y-8">
      <div className="archive-panel rounded-xl p-5 md:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-game text-[10px] text-[#f4d03f] tracking-wider uppercase mb-1">
              CHRONOLOGICAL ARCHIVE // 1960s–2020s
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Skateboarding History Timeline
            </h2>
            <p className="text-sm text-[#b8c2d6] mt-1 max-w-2xl">
              Trace hardware breakthroughs, street-video milestones, video game booms, and Olympic debuts across seven decades. Select any linked tag to open its archive entry.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#b8c2d6] bg-black/40 border border-white/10 rounded-lg px-3 py-2 self-start md:self-auto">
            <Calendar size={14} className="text-[#f4d03f]" aria-hidden="true" />
            <span>
              Showing <strong className="text-white">{events.length}</strong> of {totalEvents} milestones
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 border-t border-white/10">
          <div className="lg:col-span-4">
            <label htmlFor="timeline-search" className="block font-mono text-xs uppercase tracking-wider text-[#8a96ad] mb-2">
              Search Milestones
            </label>
            <input
              id="timeline-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="e.g. urethane, ollie, Video Days, Tokyo..."
              className="w-full min-h-[44px] rounded-lg bg-black/60 border border-white/15 px-3.5 py-2 text-sm text-white placeholder:text-white/35 focus:border-[#f4d03f]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#8a96ad] mb-2">Decade</p>
            <div className="flex flex-wrap gap-1.5">
              {(['All', ...DECADES] as const).map((decade) => {
                const active = selectedDecade === decade;
                return (
                  <button
                    key={decade}
                    type="button"
                    onClick={() => onSelectDecade(decade)}
                    aria-pressed={active}
                    className={`min-h-[38px] px-3 rounded-lg font-mono text-xs border transition-colors ${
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

          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#8a96ad] mb-2">Category</p>
            <div className="flex flex-wrap gap-1.5">
              {TIMELINE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    aria-pressed={active}
                    className={`min-h-[38px] px-2.5 rounded-lg font-mono text-xs border transition-colors ${
                      active
                        ? 'bg-[#f4d03f] text-black border-[#f4d03f] font-semibold'
                        : 'bg-black/40 text-[#b8c2d6] border-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="archive-panel rounded-xl p-10 text-center">
          <p className="text-base text-[#b8c2d6]">No historical milestones match your current filter.</p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onSelectDecade('All');
              onSelectCategory('All');
            }}
            className="mt-4 min-h-[44px] px-5 rounded-lg bg-[#f4d03f] text-black font-semibold text-sm hover:bg-white transition-colors"
          >
            Reset Timeline Filters
          </button>
        </div>
      ) : (
        <ol className="relative border-l-2 border-[#f4d03f]/35 ml-3 md:ml-5 space-y-6">
          {events.map((event) => (
            <li key={event.id} className="pl-6 md:pl-8 relative">
              <span
                className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-[#080a10] border-2 border-[#f4d03f]"
                aria-hidden="true"
              />
              <article className="archive-card rounded-xl p-5 md:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-game text-xs text-black bg-[#f4d03f] px-2.5 py-1 rounded">
                      {event.year}
                    </span>
                    <span className="font-mono text-xs text-[#8a96ad] uppercase tracking-wider">
                      {event.decade}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#f4d03f] bg-[#f4d03f]/10 border border-[#f4d03f]/25 px-2.5 py-1 rounded-full">
                      {categoryIcon(event.category)}
                      {event.category}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white leading-snug">{event.title}</h3>
                  <p className="text-sm md:text-base text-[#b8c2d6] mt-2 leading-relaxed max-w-3xl">
                    {event.summary}
                  </p>
                </div>

                <div className="rounded-lg bg-black/45 border border-white/10 px-4 py-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#f4d03f] mb-1">
                    Cultural &amp; Technical Impact
                  </p>
                  <p className="text-sm text-white/90 leading-relaxed">{event.impact}</p>
                </div>

                {event.relatedNames.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono text-xs text-[#8a96ad]">Archive Links:</span>
                    {event.relatedNames.map((name) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => onInspectRelatedName(name)}
                        className="inline-flex items-center gap-1 min-h-[34px] px-3 rounded-lg bg-white/5 border border-white/15 text-xs font-mono text-white hover:border-[#f4d03f] hover:text-[#f4d03f] transition-colors"
                      >
                        <span>{name}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
