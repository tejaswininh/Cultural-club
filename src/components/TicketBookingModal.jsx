import React, { useState, useEffect } from 'react';
import { 
  X, Ticket, Calendar, MapPin, Clock, CheckCircle2, 
  Download, Sparkles, User, Mail, Hash, Phone, ShieldCheck, Printer
} from 'lucide-react';

export default function TicketBookingModal({ event, user, onClose }) {
  const [formData, setFormData] = useState({
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    studentId: '',
    phone: '',
    passType: 'General Student Pass',
    quantity: 1
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [passCode, setPassCode] = useState('');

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
    // Generate random pass code on mount
    const randomHex = Math.random().toString(36).substring(2, 7).toUpperCase();
    setPassCode(`NOEL-FEST-26-${randomHex}`);

    // Escape key listener
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!event) return null;

  const feeAmount = event.feeAmount || 0;
  const totalPrice = feeAmount * formData.quantity;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.studentId) return;
    setIsSubmitted(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-night-900 border border-gold-500/30 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden z-10 my-8">
        {/* Festive top strip */}
        <div className="h-2 bg-gradient-to-r from-crimson-600 via-gold-400 to-evergreen-600" />

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          /* ================= BOOKING FORM ================= */
          <div className="p-6 sm:p-8">
            {/* Header info */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crimson-900/60 border border-crimson-500/30 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-2">
                <Ticket className="w-3.5 h-3.5" />
                <span>Fest Event Registration</span>
              </span>
              <h3 className="font-festive text-2xl sm:text-3xl font-bold text-white leading-tight">
                {event.title}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span className="flex items-center gap-1 text-gold-300">
                  <Calendar className="w-3.5 h-3.5" /> {event.day}
                </span>
                <span className="text-white/30">•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gold-400" /> {event.time}
                </span>
                <span className="text-white/30">•</span>
                <span className="flex items-center gap-1 text-crimson-400">
                  <MapPin className="w-3.5 h-3.5" /> {event.venue}
                </span>
              </div>
            </div>

            {/* Form */}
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
                    placeholder="e.g. Jessica Fernandes"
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
                    College / Personal Email <span className="text-crimson-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="student@university.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-night-950/70 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Student ID / Roll No. <span className="text-crimson-400">*</span>
                  </label>
                  <div className="relative">
                    <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. 23BCA104"
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      className="w-full bg-night-950/70 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/50"
                    />
                  </div>
                </div>
              </div>

              {/* Pass Tier & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Pass Category
                  </label>
                  <select
                    value={formData.passType}
                    onChange={(e) => setFormData({ ...formData, passType: e.target.value })}
                    className="w-full bg-night-950/70 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
                  >
                    <option value="General Student Pass">General Student Pass</option>
                    <option value="Performer / Participant">Performer / Participant</option>
                    <option value="VIP Guest Pass">VIP Front Row Pass</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Number of Passes
                  </label>
                  <select
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                    className="w-full bg-night-950/70 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Pass' : 'Passes'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Pricing breakdown summary */}
              <div className="p-3.5 rounded-xl bg-night-950/60 border border-white/5 flex items-center justify-between text-xs sm:text-sm">
                <div>
                  <span className="text-slate-400">Total Payable:</span>
                  <span className="ml-2 font-festive text-base font-bold text-gold-300">
                    {feeAmount === 0 ? 'FREE ENTRY' : `₹${totalPrice}`}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                  <ShieldCheck className="w-4 h-4 text-evergreen-400" /> Instant Digital Pass
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-crimson-700 to-crimson-600 hover:from-crimson-600 hover:to-crimson-500 text-white font-semibold text-sm shadow-lg shadow-crimson-950/60 transition-all flex items-center justify-center gap-2 border border-crimson-400/30"
              >
                <Sparkles className="w-4 h-4 text-gold-300" />
                <span>Confirm &amp; Generate Fest Pass</span>
              </button>
            </form>
          </div>
        ) : (
          /* ================= SUCCESS STATE: DIGITAL PASS ================= */
          <div className="p-6 sm:p-8 text-center animate-fadeIn">
            <div className="w-14 h-14 mx-auto rounded-full bg-evergreen-950 border border-evergreen-500/40 flex items-center justify-center text-evergreen-400 mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-festive text-2xl font-bold text-white mb-1">
              Booking Confirmed!
            </h3>
            <p className="text-xs text-slate-300 mb-6">
              Your digital entry pass is active. A copy has also been dispatched to{' '}
              <span className="text-gold-300 font-medium">{formData.email}</span>.
            </p>

            {/* Visual Digital Ticket Card */}
            <div className="relative mx-auto text-left rounded-2xl bg-gradient-to-br from-night-950 via-night-900 to-night-950 border-2 border-gold-500/40 p-5 shadow-2xl overflow-hidden mb-6">
              {/* Decorative side notches */}
              <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 rounded-full bg-night-900 border-r border-gold-500/40" />
              <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-night-900 border-l border-gold-500/40" />

              {/* Watermark Logo */}
              <div className="absolute -right-6 -bottom-6 text-white/5 pointer-events-none font-festive text-9xl font-black">
                ❄
              </div>

              {/* Ticket Top bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🎄</span>
                  <div>
                    <div className="font-festive text-xs font-bold text-white tracking-wide">NOËL CULTURAL SOCIETY</div>
                    <div className="text-[10px] text-gold-400">Winter Bells Gala '26</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gold-500/20 text-gold-300 border border-gold-400/40">
                    {formData.passType}
                  </span>
                </div>
              </div>

              {/* Event Info */}
              <div className="space-y-1 mb-4">
                <h4 className="font-festive text-base sm:text-lg font-bold text-white leading-tight">
                  {event.title}
                </h4>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Calendar className="w-3.5 h-3.5 text-gold-400" />
                  <span>{event.day} · {event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-crimson-400" />
                  <span>{event.venue}</span>
                </div>
              </div>

              {/* Attendee Details Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs border-t border-dashed border-white/20 pt-3 mb-4">
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase">Attendee</span>
                  <span className="font-medium text-white">{formData.fullName}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase">Roll / Student ID</span>
                  <span className="font-medium text-white">{formData.studentId}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase">Passes Issued</span>
                  <span className="font-medium text-gold-300">{formData.quantity} Person(s)</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase">Pass Verification Code</span>
                  <span className="font-mono font-bold text-white tracking-wider">{passCode}</span>
                </div>
              </div>

              {/* Barcode representation */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <div className="font-mono tracking-widest text-[11px] text-slate-500">
                  ||| | |||| | ||| |||| || | |||| ||
                </div>
                <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                  ● ACTIVE PASS
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
              <button
                onClick={handlePrint}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-night-800 hover:bg-night-700 text-white text-xs font-semibold border border-white/15 transition-colors"
              >
                <Printer className="w-4 h-4 text-gold-400" />
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-crimson-700 hover:bg-crimson-600 text-white text-xs font-semibold shadow-md transition-colors"
              >
                Close &amp; Return to Fest
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
