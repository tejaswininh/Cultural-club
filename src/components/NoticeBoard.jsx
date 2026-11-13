import React, { useState } from 'react';
import { Bell, Sparkles, AlertCircle, ArrowUpRight, Check, Send } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/clubData';

export default function NoticeBoard({ onOpenJoinModal }) {
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!emailInput) return;
    setSubscribed(true);
  };

  return (
    <section id="notices" className="relative py-16 px-4 sm:px-6 lg:px-8 bg-night-950/90">
      <div className="relative max-w-6xl mx-auto">
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-night-900/90 via-night-900/60 to-night-950 border border-gold-500/20 shadow-2xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-400 mb-1">
                <Bell className="w-3.5 h-3.5" />
                <span>Live Bulletin &amp; Updates</span>
              </div>
              <h2 className="font-festive text-2xl sm:text-3xl font-bold text-white">
                Campus Notice Board
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs text-slate-300 font-medium">Rehearsal &amp; Fest Desk Live</span>
            </div>
          </div>

          {/* Announcements List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {ANNOUNCEMENTS.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-night-950/70 border border-white/5 hover:border-gold-500/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        item.urgent
                          ? 'bg-crimson-900/60 text-crimson-300 border border-crimson-500/30'
                          : 'bg-gold-500/10 text-gold-300 border border-gold-500/20'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span className="text-[11px] text-slate-400">{item.date}</span>
                  </div>

                  <h3 className="font-festive text-base font-bold text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {item.urgent && (
                  <button
                    onClick={onOpenJoinModal}
                    className="inline-flex items-center gap-1 text-xs text-gold-300 hover:text-gold-200 font-semibold group pt-2 border-t border-white/5"
                  >
                    <span>Register Audition Slot</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Newsletter / Notifications Sign-up Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-crimson-950/60 via-night-900 to-evergreen-950/60 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="font-festive text-lg font-bold text-white">
                Never miss an audition call or fest release
              </h4>
              <p className="text-xs text-slate-300">
                Receive instant schedule reminders, workshop invitations, and fest results via email.
              </p>
            </div>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full md:w-auto">
                <input
                  type="email"
                  required
                  placeholder="student@university.edu"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="bg-night-950/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-gold-400 w-full sm:w-64"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-night-950 font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-md transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Subscribe</span>
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/50 px-4 py-2 rounded-xl border border-emerald-500/30">
                <Check className="w-4 h-4" />
                <span>Subscribed! You will receive priority gala notifications.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
