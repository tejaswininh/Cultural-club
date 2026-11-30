import React, { useState } from 'react';
import { Sparkles, Calendar, Users, Image, Bell, Menu, X, Snowflake, Ticket, Music, User, LogOut } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';

export default function Navbar({ 
  user,
  onOpenAuthModal,
  onSignOut,
  onOpenJoinModal, 
  snowEnabled, 
  setSnowEnabled 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fairyColors = [
    '#C41E3A', '#D4AF37', '#1B4D3E', '#F8FAFC', '#E34242', 
    '#D4AF37', '#1B4D3E', '#C41E3A', '#D4AF37', '#469672',
    '#C41E3A', '#D4AF37', '#1B4D3E', '#F8FAFC', '#E34242',
    '#D4AF37', '#1B4D3E', '#C41E3A', '#D4AF37', '#469672'
  ];

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Member';

  return (
    <header className="sticky top-0 z-40 bg-night/90 backdrop-blur-md border-b border-gold-500/20 shadow-xl">
      {/* Decorative Festive Fairy Lights Bar */}
      <div className="h-2.5 w-full bg-night-card flex items-center justify-around overflow-hidden px-2 border-b border-white/5">
        {fairyColors.map((color, idx) => (
          <span
            key={idx}
            className="fairy-light"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 8px ${color}`,
              animationDelay: `${(idx % 5) * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">

          {/* Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-crimson-600 to-crimson-800 border border-gold-500/40 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
              <span className="text-xl">🎄</span>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-festive text-xl sm:text-2xl font-bold tracking-wider text-white">
                  NOËL
                </span>
                <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/30">
                  Cultural Society
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block tracking-wide">
                Annual Winter &amp; Christmas Cultural Festival
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <a
              href="#events"
              className="text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors flex items-center gap-1.5"
            >
              <Ticket className="w-4 h-4 text-crimson-400" />
              <span>Events &amp; Passes</span>
            </a>

            <a
              href="#schedule"
              className="text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4 text-gold-400" />
              <span>Fest Schedule</span>
            </a>

            <a
              href="#wings"
              className="text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors flex items-center gap-1.5"
            >
              <Music className="w-4 h-4 text-evergreen-400" />
              <span>Cultural Wings</span>
            </a>

            <a
              href="#gallery"
              className="text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors flex items-center gap-1.5"
            >
              <Image className="w-4 h-4 text-slate-400" />
              <span>Gallery</span>
            </a>

            <a
              href="#team"
              className="text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors flex items-center gap-1.5"
            >
              <Users className="w-4 h-4 text-slate-400" />
              <span>Committee</span>
            </a>

            <a
              href="#notices"
              className="text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors flex items-center gap-1.5"
            >
              <Bell className="w-4 h-4 text-gold-400" />
              <span>Notices</span>
            </a>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Snow Effect Toggle */}
            <button
              type="button"
              onClick={() => setSnowEnabled(!snowEnabled)}
              title={snowEnabled ? "Turn off snowfall" : "Turn on snowfall"}
              className={`p-2.5 rounded-xl border transition-all duration-200 text-xs font-semibold flex items-center gap-1.5 ${
                snowEnabled
                  ? 'bg-evergreen-900/60 border-evergreen-600/50 text-white'
                  : 'bg-night-card border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              <Snowflake className={`w-4 h-4 ${snowEnabled ? 'text-cyan-300 animate-spin-slow' : ''}`} />
              <span className="hidden md:inline">{snowEnabled ? 'Snow: On' : 'Snow: Off'}</span>
            </button>

            {/* Authentication Button: Sign In or User Profile Badge */}
            {!user ? (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-night-card hover:bg-night-light border border-white/10 hover:border-gold-400/50 text-slate-200 hover:text-white text-xs font-semibold transition-all duration-200 shadow-sm"
              >
                <User className="w-3.5 h-3.5 text-gold-400" />
                <span>Sign In</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-night-950/80 border border-gold-500/30 text-xs">
                  <User className="w-3.5 h-3.5 text-gold-400" />
                  <span className="text-white font-medium max-w-[110px] truncate">
                    {displayName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="p-2 sm:px-2.5 sm:py-2 rounded-xl bg-white/5 hover:bg-crimson-950/80 border border-white/10 hover:border-crimson-500/40 text-slate-300 hover:text-crimson-300 text-xs font-medium transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden md:inline ml-1">Sign Out</span>
                </button>
              </div>
            )}

            {/* Audition / Join Button */}
            <button
              type="button"
              onClick={onOpenJoinModal}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-night-card hover:bg-night-light border border-gold-500/30 text-gold-300 font-semibold text-xs transition-all duration-200 shadow-sm hover:border-gold-500"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Auditions Open</span>
            </button>

            {/* Book Fest Passes CTA */}
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('events');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-crimson-600 to-crimson-700 hover:from-crimson-500 hover:to-crimson-600 text-white font-bold text-xs sm:text-sm tracking-wide shadow-md glow-crimson transition-all duration-200 flex items-center gap-2"
            >
              <Ticket className="w-4 h-4" />
              <span>Fest Passes</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:bg-white/10 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-night-card border-b border-gold-500/20 px-5 py-6 space-y-4 animate-fadeIn">
          {/* User status on mobile */}
          {user ? (
            <div className="p-3 rounded-xl bg-night-950/80 border border-gold-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs">
                <User className="w-4 h-4 text-gold-400" />
                <span className="text-white font-medium">{displayName}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignOut();
                }}
                className="text-xs text-crimson-400 hover:text-crimson-300 flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuthModal();
              }}
              className="w-full py-2.5 rounded-xl bg-night-light border border-white/15 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4 text-gold-400" />
              <span>Sign In / Create Account</span>
            </button>
          )}

          <nav className="flex flex-col space-y-3">
            <a
              href="#events"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-gold-400 flex items-center gap-2.5 py-1"
            >
              <Ticket className="w-4 h-4 text-crimson-400" />
              <span>Events &amp; Passes</span>
            </a>

            <a
              href="#schedule"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-gold-400 flex items-center gap-2.5 py-1"
            >
              <Calendar className="w-4 h-4 text-gold-400" />
              <span>Fest Schedule</span>
            </a>

            <a
              href="#wings"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-gold-400 flex items-center gap-2.5 py-1"
            >
              <Music className="w-4 h-4 text-evergreen-400" />
              <span>Cultural Wings</span>
            </a>

            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-gold-400 flex items-center gap-2.5 py-1"
            >
              <Image className="w-4 h-4 text-slate-400" />
              <span>Gallery &amp; Archives</span>
            </a>

            <a
              href="#team"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-gold-400 flex items-center gap-2.5 py-1"
            >
              <Users className="w-4 h-4 text-slate-400" />
              <span>Leadership Board</span>
            </a>

            <a
              href="#notices"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-gold-400 flex items-center gap-2.5 py-1"
            >
              <Bell className="w-4 h-4 text-gold-400" />
              <span>Live Notices</span>
            </a>
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenJoinModal();
              }}
              className="w-full py-2.5 rounded-xl bg-night-light border border-gold-500/40 text-gold-300 font-semibold text-xs flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Apply for Club Audition</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
