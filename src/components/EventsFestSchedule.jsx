import React, { useState } from 'react';
import { 
  Calendar, Clock, MapPin, Users, Ticket, Sparkles, Filter, 
  ChevronRight, Music, Flame, Drama, Palette, BookOpen, CheckCircle 
} from 'lucide-react';
import { UPCOMING_EVENTS, FEST_SCHEDULE } from '../data/clubData';

export default function EventsFestSchedule({ onSelectEventForBooking }) {
  const [activeTab, setActiveTab] = useState('events'); // 'events' | 'schedule'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const categories = ['All', 'Music', 'Dance', 'Drama', 'Arts', 'Literary'];

  const filteredEvents = selectedCategory === 'All'
    ? UPCOMING_EVENTS
    : UPCOMING_EVENTS.filter(e => e.category === selectedCategory || (selectedCategory === 'Drama' && e.wing === 'Theatre'));

  return (
    <section id="events" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-night-950/70">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-evergreen-900/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-crimson-900/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-300 text-xs font-festive tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Winter Gala '26 Programming</span>
          </div>
          <h2 className="font-festive text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Events &amp; Festival Schedule
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
            From the 40-voice candlelight choir and adrenaline-pumping street dance battles to cozy bonfire poetry circles. Explore our lineup and reserve your festival passes.
          </p>

          {/* Primary View Switcher: Events Grid vs 5-Day Timeline */}
          <div className="mt-8 inline-flex p-1 rounded-xl bg-night-900/90 border border-white/10 shadow-inner">
            <button
              onClick={() => setActiveTab('events')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'events'
                  ? 'bg-crimson-700 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Ticket className="w-4 h-4" />
              <span>Signature Events ({UPCOMING_EVENTS.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'schedule'
                  ? 'bg-evergreen-700 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>5-Day Timeline Itinerary</span>
            </button>
          </div>
        </div>

        {/* ================= TAB 1: SIGNATURE EVENTS ================= */}
        {activeTab === 'events' && (
          <div>
            {/* Category Filter Pills */}
            <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
              <span className="text-xs text-slate-400 mr-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Filter:
              </span>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                    selectedCategory === cat
                      ? 'bg-gold-500/20 text-gold-300 border-gold-400/50 shadow-sm'
                      : 'bg-night-900/60 text-slate-400 border-white/5 hover:text-white hover:border-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredEvents.map(event => (
                <div
                  key={event.id}
                  className="group relative bg-night-900/80 rounded-2xl overflow-hidden border border-white/10 hover:border-gold-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-crimson-950/40 flex flex-col"
                >
                  {/* Event Image & Badges */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-night-950">
                    <img
                      src={event.coverImage}
                      alt={event.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/30 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-night-950/80 backdrop-blur-md text-[11px] font-semibold text-gold-300 border border-gold-500/30">
                        {event.day}
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-crimson-900/80 backdrop-blur-md text-[11px] font-medium text-white border border-crimson-500/30">
                        {event.badge}
                      </span>
                    </div>

                    {/* Spots remaining badge */}
                    <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-night-900/85 backdrop-blur-md text-[10px] text-slate-300 border border-white/10">
                      <span className="text-gold-400 font-semibold">{event.spotsLeft}</span> spots left
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Title & Performer */}
                      <h3 className="font-festive text-lg sm:text-xl font-bold text-white group-hover:text-gold-200 transition-colors line-clamp-1 mb-1">
                        {event.title}
                      </h3>
                      <p className="text-xs text-gold-400/90 font-medium mb-3 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{event.performer}</span>
                      </p>

                      {/* Description */}
                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
                        {event.description}
                      </p>

                      {/* Metadata Row: Time & Venue */}
                      <div className="space-y-1.5 pt-3 border-t border-white/5 text-xs text-slate-400 mb-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-crimson-400 shrink-0" />
                          <span className="truncate">{event.venue}</span>
                        </div>
                      </div>
                    </div>

                    {/* Price and Booking CTA */}
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase tracking-wider">Pass Fee</span>
                        <span className="font-festive font-bold text-sm text-gold-300">
                          {event.price}
                        </span>
                      </div>

                      <button
                        onClick={() => onSelectEventForBooking(event)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-crimson-700 hover:bg-crimson-600 text-white text-xs font-semibold shadow-md shadow-crimson-950/50 hover:shadow-crimson-900/60 transition-all group/btn"
                      >
                        <Ticket className="w-3.5 h-3.5 text-gold-300" />
                        <span>Book Pass</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 2: 5-DAY TIMELINE ITINERARY ================= */}
        {activeTab === 'schedule' && (
          <div id="schedule" className="max-w-4xl mx-auto">
            {/* Day selector tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-8">
              {FEST_SCHEDULE.map((daySchedule, idx) => (
                <button
                  key={daySchedule.day}
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    selectedDayIndex === idx
                      ? 'bg-evergreen-900/60 border-evergreen-400/60 text-white shadow-lg'
                      : 'bg-night-900/60 border-white/5 text-slate-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <span className="block font-festive text-sm font-bold text-gold-300">{daySchedule.day}</span>
                  <span className="block text-[11px] text-slate-300 font-medium">{daySchedule.date}</span>
                </button>
              ))}
            </div>

            {/* Selected Day Header */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-evergreen-950/80 to-night-900 border border-evergreen-600/30 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs uppercase tracking-widest text-gold-400 font-festive font-semibold">
                  {FEST_SCHEDULE[selectedDayIndex].day} Focus
                </span>
                <h3 className="font-festive text-xl font-bold text-white">
                  {FEST_SCHEDULE[selectedDayIndex].theme}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10 w-fit">
                <Calendar className="w-3.5 h-3.5 text-evergreen-400" />
                <span>{FEST_SCHEDULE[selectedDayIndex].date}</span>
              </span>
            </div>

            {/* Chronological Schedule List */}
            <div className="relative pl-6 sm:pl-8 border-l-2 border-evergreen-800/40 space-y-6">
              {FEST_SCHEDULE[selectedDayIndex].items.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline bullet */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-night-950 border-2 border-gold-400 group-hover:border-crimson-400 group-hover:scale-125 transition-all shadow" />

                  <div className="p-4 rounded-xl bg-night-900/70 border border-white/5 group-hover:border-gold-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-300 bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/20">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-crimson-400" />
                          {item.venue}
                        </span>
                      </div>
                      <h4 className="font-festive text-base sm:text-lg font-bold text-white group-hover:text-gold-200 transition-colors">
                        {item.event}
                      </h4>
                    </div>

                    <div className="shrink-0 flex items-center gap-2">
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 text-evergreen-400" /> Open to All
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
