import React, { useState } from 'react';
import { Camera, Sparkles, X, ZoomIn, Calendar, Tag } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/clubData';

export default function FestiveGallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const filters = ['All', 'Music', 'Dance', 'Theatre', 'Fine Arts', 'Literary'];

  const filteredPhotos = activeFilter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-night-950">
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-crimson-900/60 border border-crimson-500/30 text-gold-300 text-xs font-festive tracking-widest uppercase mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>Winter Gala Archives</span>
          </div>
          <h2 className="font-festive text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Moments Frozen in Joy
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
            Snapshots from previous Christmas galas, midnight choir vigils, dance showdowns, and starlit bonfires that have shaped our cultural legacy.
          </p>

          {/* Filter Bar */}
          <div className="flex items-center justify-center gap-2 flex-wrap mt-8">
            {filters.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  activeFilter === category
                    ? 'bg-crimson-700 text-white border-crimson-500 shadow-md'
                    : 'bg-night-900 text-slate-400 border-white/10 hover:text-white hover:border-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={index}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-white/10 bg-night-900 cursor-pointer shadow-lg hover:shadow-2xl hover:border-gold-500/50 transition-all duration-300"
            >
              {/* Image */}
              <img
                src={photo.url}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Badges on top */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-night-950/80 backdrop-blur-md text-[11px] font-semibold text-gold-300 border border-gold-500/30">
                  {photo.year}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-evergreen-900/80 backdrop-blur-md text-[11px] font-medium text-slate-200 border border-evergreen-500/30">
                  {photo.category}
                </span>
              </div>

              {/* Zoom hint icon */}
              <div className="absolute top-3 right-3 p-2 rounded-full bg-night-950/70 text-slate-300 group-hover:text-gold-300 group-hover:bg-night-900 transition-colors">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Bottom Caption & Title */}
              <div className="absolute bottom-0 inset-x-0 p-5 transform translate-y-1 group-hover:translate-y-0 transition-transform">
                <h3 className="font-festive text-lg font-bold text-white group-hover:text-gold-200 transition-colors mb-1">
                  {photo.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-950/90 backdrop-blur-md animate-fadeIn"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-3xl w-full bg-night-900 border border-gold-500/40 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-night-950/80 text-white hover:text-gold-300 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[65vh] w-full bg-black overflow-hidden flex items-center justify-center">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain max-h-[65vh]"
                />
              </div>

              <div className="p-6 bg-night-900">
                <div className="flex items-center gap-3 text-xs text-gold-400 mb-2 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {selectedPhoto.year}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" /> {selectedPhoto.category}
                  </span>
                </div>
                <h4 className="font-festive text-2xl font-bold text-white mb-2">
                  {selectedPhoto.title}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedPhoto.caption}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
