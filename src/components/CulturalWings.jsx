import React from 'react';
import { 
  Music, Flame, Drama, Palette, BookOpen, Sparkles, 
  Calendar, Users, ArrowRight, CheckCircle2 
} from 'lucide-react';
import { CULTURAL_WINGS } from '../data/clubData';

// Map icon strings to Lucide components
const iconMap = {
  Music: Music,
  Flame: Flame,
  Drama: Drama,
  Palette: Palette,
  BookOpen: BookOpen,
  Sparkles: Sparkles
};

export default function CulturalWings({ onOpenJoinModal }) {
  return (
    <section id="wings" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-night-900/40">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gold-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-evergreen-800/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-evergreen-950/80 border border-evergreen-500/30 text-evergreen-300 text-xs font-festive tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Creative Departments</span>
          </div>
          <h2 className="font-festive text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            The 6 Cultural Wings
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
            Every artist needs a tribe. Noël houses six dedicated performing and fine arts societies rehearsing year-round to compete nationally and light up university stages.
          </p>
        </div>

        {/* Wings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {CULTURAL_WINGS.map((wing) => {
            const IconComponent = iconMap[wing.icon] || Sparkles;

            return (
              <div
                key={wing.id}
                className="group relative bg-night-900/90 rounded-2xl overflow-hidden border border-white/10 hover:border-gold-500/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-evergreen-950/50 flex flex-col justify-between"
              >
                {/* Header Image */}
                <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-night-950">
                  <img
                    src={wing.image}
                    alt={wing.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/40 to-transparent" />

                  {/* Icon badge floating */}
                  <div className="absolute top-3 left-3 p-2.5 rounded-xl bg-night-950/80 backdrop-blur-md border border-white/10 text-gold-300 shadow-md">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Discipline Badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-evergreen-900/80 backdrop-blur-md border border-evergreen-500/30 text-[11px] font-semibold text-white">
                    {wing.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-festive text-xl font-bold text-white group-hover:text-gold-200 transition-colors mb-2">
                      {wing.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                      {wing.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {wing.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-night-950 text-slate-300 border border-white/5"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metadata and Action */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span className="truncate max-w-[150px]">{wing.lead}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-right">
                        <Calendar className="w-3.5 h-3.5 text-evergreen-400 shrink-0" />
                        <span>{wing.rehearsalDays}</span>
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenJoinModal(wing.name)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-night-800/80 hover:bg-gold-500/10 text-gold-300 hover:text-gold-200 font-semibold text-xs border border-gold-500/30 hover:border-gold-400/50 transition-all group/btn"
                    >
                      <span>Audition for {wing.name.split('·')[0].trim()}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
