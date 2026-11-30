import React, { useState, useEffect } from 'react';
import { 
  X, Sparkles, CheckCircle2, User, Mail, Phone, 
  GraduationCap, Music, Calendar, Link as LinkIcon, ShieldCheck 
} from 'lucide-react';
import { CULTURAL_WINGS } from '../data/clubData';

export default function JoinClubModal({ isOpen, initialWing, user, onClose }) {
  const [formData, setFormData] = useState({
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    department: '2nd Year B.Tech / B.A',
    selectedWing: '',
    portfolioUrl: '',
    experienceText: '',
    auditionSlot: 'Saturday Slot A · 2:00 PM'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [auditionId, setAuditionId] = useState('');

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: prev.fullName || user.user_metadata?.full_name || '',
        email: prev.email || user.email || ''
      }));
    }
  }, [user]);

  useEffect(() => {
    if (initialWing) {
      setFormData(prev => ({ ...prev, selectedWing: initialWing }));
    } else {
      setFormData(prev => ({ ...prev, selectedWing: CULTURAL_WINGS[0].name }));
    }
  }, [initialWing, isOpen]);

  useEffect(() => {
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    setAuditionId(`AUD-NOEL-26-${randomHex}`);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-night-900 border border-gold-500/30 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden z-10 my-8">
        {/* Festive top strip */}
        <div className="h-2 bg-gradient-to-r from-evergreen-600 via-gold-400 to-crimson-600" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div className="p-6 sm:p-8">
            {/* Header */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-evergreen-900/60 border border-evergreen-500/30 text-evergreen-300 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                <span>Winter Auditions &amp; Inductions '26</span>
              </span>
              <h3 className="font-festive text-2xl sm:text-3xl font-bold text-white">
                Audition for Noël Cultural Society
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                Join our family of over 250 vocalists, dancers, thespians, poets, and visual artists.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full Name <span className="text-crimson-400">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Liam Gallagher"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-night-950/70 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/50"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    College Email <span className="text-crimson-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="artist@university.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-night-950/70 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    WhatsApp / Phone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-night-950/70 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>
              </div>

              {/* Wing Selection & Academic Dept */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Wing of Interest <span className="text-crimson-400">*</span>
                  </label>
                  <select
                    value={formData.selectedWing}
                    onChange={(e) => setFormData({ ...formData, selectedWing: e.target.value })}
                    className="w-full bg-night-950/70 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
                  >
                    {CULTURAL_WINGS.map(w => (
                      <option key={w.id} value={w.name}>{w.name}</option>
                    ))}
                    <option value="Festival Operations & Media Team">Fest Operations &amp; Media Crew</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Audition Slot
                  </label>
                  <select
                    value={formData.auditionSlot}
                    onChange={(e) => setFormData({ ...formData, auditionSlot: e.target.value })}
                    className="w-full bg-night-950/70 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
                  >
                    <option value="Saturday Slot A · 2:00 PM">Saturday Slot A · 2:00 PM (Admin Hall)</option>
                    <option value="Saturday Slot B · 5:00 PM">Saturday Slot B · 5:00 PM (Amphitheatre)</option>
                    <option value="Sunday Slot C · 11:00 AM">Sunday Slot C · 11:00 AM (Music Studio)</option>
                    <option value="Online Video Audition">Online Video Submission</option>
                  </select>
                </div>
              </div>

              {/* Portfolio Link / Social Link */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Performance Link / Portfolio / Instagram (Optional)
                </label>
                <div className="relative">
                  <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="url"
                    placeholder="https://instagram.com/myart or Google Drive video"
                    value={formData.portfolioUrl}
                    onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                    className="w-full bg-night-950/70 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              {/* Experience notes */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Tell us about your art &amp; past experience
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Played acoustic guitar for 3 years; sang in high school church choir; love contemporary dance..."
                  value={formData.experienceText}
                  onChange={(e) => setFormData({ ...formData, experienceText: e.target.value })}
                  className="w-full bg-night-950/70 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400 resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-evergreen-700 to-evergreen-600 hover:from-evergreen-600 hover:to-evergreen-500 text-white font-semibold text-sm shadow-lg shadow-evergreen-950/60 transition-all flex items-center justify-center gap-2 border border-evergreen-400/30"
              >
                <Sparkles className="w-4 h-4 text-gold-300" />
                <span>Submit Audition Application</span>
              </button>
            </form>
          </div>
        ) : (
          /* ================= SUCCESS CONFIRMATION ================= */
          <div className="p-6 sm:p-8 text-center animate-fadeIn">
            <div className="w-14 h-14 mx-auto rounded-full bg-evergreen-950 border border-evergreen-500/40 flex items-center justify-center text-evergreen-400 mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-festive text-2xl font-bold text-white mb-2">
              Audition Registration Received!
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mb-6">
              Welcome to the first step, <span className="text-gold-300 font-semibold">{formData.fullName}</span>! The wing leads have received your submission.
            </p>

            {/* Audition Pass summary */}
            <div className="bg-night-950/80 rounded-2xl border border-gold-500/30 p-5 text-left mb-6 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs text-slate-400">Application Number</span>
                <span className="font-mono font-bold text-gold-300 text-sm">{auditionId}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Chosen Wing:</span>
                <span className="text-white font-medium">{formData.selectedWing}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Scheduled Slot:</span>
                <span className="text-emerald-400 font-medium">{formData.auditionSlot}</span>
              </div>
              <div className="pt-2 text-[11px] text-slate-400 border-t border-white/5 leading-relaxed">
                <strong className="text-gold-400">Preparation Tip:</strong> Prepare a 2-minute showcase piece (vocal track, acoustic instrument, dance routine, or monolog). Backing track speakers will be provided.
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-night-950 text-xs font-bold shadow-md transition-colors"
            >
              Done &amp; Return to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
