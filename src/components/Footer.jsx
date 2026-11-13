import React from 'react';
import { Sparkles, MapPin, Mail, Phone, Heart, Music, Instagram, Youtube } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';

export default function Footer({ onScrollToSection, onOpenJoinModal }) {
  return (
    <footer className="relative bg-night-950 border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-slate-400">
      {/* Top decorative gradient glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🎄</span>
              <div>
                <span className="font-festive text-xl font-bold text-white tracking-wide block">
                  {CLUB_INFO.name}
                </span>
                <span className="text-[10px] text-gold-400 tracking-wider uppercase block">
                  {CLUB_INFO.university}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Uniting campus voices, instruments, rhythm, and storytelling in an annual celebration of warmth, fellowship, and festive wonder.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="#hero"
                className="w-8 h-8 rounded-lg bg-night-900 border border-white/10 flex items-center justify-center text-slate-300 hover:text-gold-300 hover:border-gold-500/40 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#hero"
                className="w-8 h-8 rounded-lg bg-night-900 border border-white/10 flex items-center justify-center text-slate-300 hover:text-crimson-400 hover:border-crimson-500/40 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#hero"
                className="w-8 h-8 rounded-lg bg-night-900 border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="Spotify"
              >
                <Music className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="font-festive text-sm font-bold text-white uppercase tracking-wider mb-4">
              Explore Fest
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onScrollToSection('events')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Events &amp; Competitions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('schedule')}
                  className="hover:text-gold-300 transition-colors"
                >
                  5-Day Schedule Timeline
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('wings')}
                  className="hover:text-gold-300 transition-colors"
                >
                  6 Cultural Wings
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('gallery')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Winter Archives Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('team')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Executive Board &amp; Faculty
                </button>
              </li>
            </ul>
          </div>

          {/* Auditions & Opportunities */}
          <div>
            <h4 className="font-festive text-sm font-bold text-white uppercase tracking-wider mb-4">
              Get Involved
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={onOpenJoinModal}
                  className="hover:text-gold-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Carol Choir Auditions</span>
                  <span className="text-[10px] text-crimson-400 font-bold">Open</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenJoinModal}
                  className="hover:text-gold-300 transition-colors"
                >
                  Dance Troupe Inductions
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenJoinModal}
                  className="hover:text-gold-300 transition-colors"
                >
                  Campus Decor &amp; Fine Arts Crew
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenJoinModal}
                  className="hover:text-gold-300 transition-colors"
                >
                  Fest Media &amp; Stage Volunteers
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Venue */}
          <div>
            <h4 className="font-festive text-sm font-bold text-white uppercase tracking-wider mb-4">
              Campus Headquarters
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-crimson-400 shrink-0 mt-0.5" />
                <span>SAC Room 204, Student Activities Center &amp; Chapel Lawns</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-white/80">noel.cultural@metropolitan.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 98450 12345 (Fest Helpdesk)</span>
              </div>
              <div className="pt-2 text-[11px] text-slate-500">
                Operating Hours: Mon - Sat · 10:00 AM - 8:00 PM
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500">
            © {new Date().getFullYear()} Noël Cultural Society. All Rights Reserved.
          </p>

          <p className="flex items-center gap-1.5 text-slate-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-crimson-500 fill-crimson-500" />
            <span>&amp; Christmas cheer for our university artists</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
