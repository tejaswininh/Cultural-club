import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Sparkles, Ticket, Users, Award, ChevronDown, Music, Bell } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';

export default function Hero({ onOpenJoinModal, onScrollToSection }) {
  // Countdown to Dec 20, 2026
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-12-20T10:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-radial-vignette">
      {/* Background festive glow circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[400px] bg-crimson-800/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-evergreen-800/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero content container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Festive badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-crimson-900/60 border border-crimson-500/40 text-gold-200 text-xs sm:text-sm font-medium backdrop-blur-md mb-6 shadow-lg shadow-crimson-950/40">
          <span className="flex h-2 w-2 rounded-full bg-gold-400 animate-ping" />
          <span className="font-festive tracking-wider">Metropolitan University</span>
          <span className="text-white/40">·</span>
          <span>Annual Winter Fest '26</span>
        </div>

        {/* Main Title */}
        <h1 className="font-festive text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight sm:leading-none mb-4">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-white to-gold-300 drop-shadow">
            Winter Bells
          </span>
          <span className="block text-2xl sm:text-4xl md:text-5xl font-serif italic text-crimson-400 font-normal mt-2">
            &amp; Yuletide Cultural Gala
          </span>
        </h1>

        {/* Subtitle / Tagline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-sans leading-relaxed mt-4 mb-8">
          Step into a starlit winter wonderland where classical choirs, electric dance cyphers, theatrical sagas, and crackling bonfire poetry ignite the Christmas spirit on campus.
        </p>

        {/* Key Event Metadata Ribbon */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-slate-300 mb-10">
          <div className="flex items-center gap-2 bg-night-800/70 border border-white/10 px-3.5 py-1.5 rounded-lg backdrop-blur-sm">
            <Calendar className="w-4 h-4 text-gold-400" />
            <span className="font-medium text-white">{CLUB_INFO.festDates}</span>
          </div>
          <div className="flex items-center gap-2 bg-night-800/70 border border-white/10 px-3.5 py-1.5 rounded-lg backdrop-blur-sm">
            <MapPin className="w-4 h-4 text-crimson-400" />
            <span className="font-medium text-white">{CLUB_INFO.venue}</span>
          </div>
          <div className="flex items-center gap-2 bg-night-800/70 border border-white/10 px-3.5 py-1.5 rounded-lg backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-gold-300" />
            <span className="font-medium text-white">45+ Campus Competitions</span>
          </div>
        </div>

        {/* Countdown Timer Block */}
        <div className="max-w-2xl mx-auto mb-10 p-5 rounded-2xl bg-night-900/80 border border-gold-500/20 backdrop-blur-md shadow-2xl shadow-night-950/80">
          <div className="flex items-center justify-center gap-2 mb-3 text-xs uppercase tracking-widest text-gold-400 font-festive">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Festival Countdown</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
            <div className="bg-night-950/70 border border-white/5 rounded-xl p-2.5 sm:p-3">
              <span className="block font-festive text-2xl sm:text-4xl font-bold text-white tracking-tight">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="block text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider mt-1">Days</span>
            </div>
            <div className="bg-night-950/70 border border-white/5 rounded-xl p-2.5 sm:p-3">
              <span className="block font-festive text-2xl sm:text-4xl font-bold text-gold-300 tracking-tight">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="block text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider mt-1">Hours</span>
            </div>
            <div className="bg-night-950/70 border border-white/5 rounded-xl p-2.5 sm:p-3">
              <span className="block font-festive text-2xl sm:text-4xl font-bold text-crimson-400 tracking-tight">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="block text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider mt-1">Minutes</span>
            </div>
            <div className="bg-night-950/70 border border-white/5 rounded-xl p-2.5 sm:p-3">
              <span className="block font-festive text-2xl sm:text-4xl font-bold text-white tracking-tight animate-pulse">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="block text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider mt-1">Seconds</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={() => onScrollToSection('events')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-crimson-700 to-crimson-600 hover:from-crimson-600 hover:to-crimson-500 text-white font-medium text-sm sm:text-base shadow-lg shadow-crimson-900/50 hover:shadow-crimson-700/60 transition-all duration-300 border border-crimson-400/30 group"
          >
            <Ticket className="w-5 h-5 text-gold-300 group-hover:rotate-12 transition-transform" />
            <span>Book Fest Passes &amp; Events</span>
          </button>

          <button
            onClick={onOpenJoinModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-night-800/80 hover:bg-night-700/90 text-white font-medium text-sm sm:text-base border border-gold-500/30 hover:border-gold-400/60 shadow-lg shadow-night-950/50 transition-all duration-300 group"
          >
            <Sparkles className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
            <span>Audition / Join a Wing</span>
          </button>

          <button
            onClick={() => onScrollToSection('schedule')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 text-sm sm:text-base transition-colors"
          >
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>5-Day Timeline</span>
          </button>
        </div>

        {/* Quick Highlights / Stats Counter Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 pt-6 border-t border-white/10 max-w-4xl mx-auto">
          <div className="text-center p-3 rounded-xl bg-night-900/40 border border-white/5">
            <div className="font-festive text-2xl sm:text-3xl font-bold text-gold-300">
              {CLUB_INFO.stats.membersCount}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Active Student Artists</div>
          </div>
          <div className="text-center p-3 rounded-xl bg-night-900/40 border border-white/5">
            <div className="font-festive text-2xl sm:text-3xl font-bold text-white">
              {CLUB_INFO.stats.activeWings}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Specialized Societies</div>
          </div>
          <div className="text-center p-3 rounded-xl bg-night-900/40 border border-white/5">
            <div className="font-festive text-2xl sm:text-3xl font-bold text-crimson-400">
              {CLUB_INFO.stats.eventsOrganized}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Winter Fest Events</div>
          </div>
          <div className="text-center p-3 rounded-xl bg-night-900/40 border border-white/5">
            <div className="font-festive text-2xl sm:text-3xl font-bold text-gold-200">
              {CLUB_INFO.stats.festFootfall}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Expected Footfall</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => onScrollToSection('events')}
            className="text-slate-400 hover:text-gold-300 transition-colors animate-bounce flex flex-col items-center gap-1 text-xs"
            aria-label="Scroll to events"
          >
            <span className="tracking-wider uppercase text-[10px]">Explore Fest</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
