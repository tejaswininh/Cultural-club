import React from 'react';
import { Award, Sparkles, Quote, Mail, Linkedin } from 'lucide-react';
import { COMMITTEE_TEAM } from '../data/clubData';

export default function TeamBoard() {
  return (
    <section id="team" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-night-900/60">
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-festive tracking-widest uppercase mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Club Leadership</span>
          </div>
          <h2 className="font-festive text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Meet the Executive Board
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
            The passionate minds and mentors working tirelessly across rehearsals, logistics, stage production, and decor to bring Noël alive.
          </p>
        </div>

        {/* Committee Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMITTEE_TEAM.map((member, idx) => (
            <div
              key={idx}
              className="group relative bg-night-950/80 rounded-2xl overflow-hidden border border-white/10 hover:border-gold-400/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-night-950/70 flex flex-col justify-between"
            >
              {/* Member portrait */}
              <div className="relative h-64 w-full overflow-hidden bg-night-900">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/20 to-transparent" />

                {/* Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-night-900/80 backdrop-blur-md border border-gold-500/30 text-[10px] font-semibold text-gold-300">
                  {member.badge}
                </div>
              </div>

              {/* Details & Quote */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-festive text-lg font-bold text-white group-hover:text-gold-200 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-crimson-400 mb-1">
                    {member.role}
                  </p>
                  <p className="text-[11px] text-slate-400 mb-4">
                    {member.department}
                  </p>

                  <div className="relative p-3 rounded-xl bg-night-900/90 border border-white/5 text-xs text-slate-300 italic mb-4 leading-relaxed">
                    <Quote className="w-3.5 h-3.5 text-gold-400/60 inline mr-1 -mt-1" />
                    "{member.quote}"
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Noël Council</span>
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-white/5 hover:bg-gold-500/20 hover:text-gold-300 transition-colors cursor-pointer">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <span className="p-1.5 rounded-lg bg-white/5 hover:bg-gold-500/20 hover:text-gold-300 transition-colors cursor-pointer">
                      <Linkedin className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
