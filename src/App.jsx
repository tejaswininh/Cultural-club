import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SnowEffect from './components/SnowEffect';
import Hero from './components/Hero';
import NoticeBoard from './components/NoticeBoard';
import EventsFestSchedule from './components/EventsFestSchedule';
import CulturalWings from './components/CulturalWings';
import FestiveGallery from './components/FestiveGallery';
import TeamBoard from './components/TeamBoard';
import Footer from './components/Footer';
import TicketBookingModal from './components/TicketBookingModal';
import JoinClubModal from './components/JoinClubModal';

export default function App() {
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [ticketModalEvent, setTicketModalEvent] = useState(null);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [initialWingForJoin, setInitialWingForJoin] = useState('');

  // Scroll to section helper
  const handleScrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Open ticket modal with selected event
  const handleSelectEventForBooking = (event) => {
    setTicketModalEvent(event);
  };

  // Open audition / join modal with optional wing pre-selection
  const handleOpenJoinModal = (wingName = '') => {
    setInitialWingForJoin(typeof wingName === 'string' ? wingName : '');
    setIsJoinModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-night-950 text-slate-100 font-sans selection:bg-crimson-600 selection:text-white overflow-x-hidden">
      {/* Dynamic Canvas Snowfall Layer */}
      <SnowEffect enabled={snowEnabled} />

      {/* Main Festive Navigation Bar */}
      <Navbar
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled(prev => !prev)}
        onOpenAuditionModal={() => handleOpenJoinModal()}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section with Countdown & Fest Banner */}
        <Hero
          onOpenJoinModal={() => handleOpenJoinModal()}
          onScrollToSection={handleScrollToSection}
        />

        {/* Priority Campus Notice & Announcements Board */}
        <NoticeBoard
          onOpenJoinModal={() => handleOpenJoinModal()}
        />

        {/* Signature Events & 5-Day Schedule Timeline */}
        <EventsFestSchedule
          onSelectEventForBooking={handleSelectEventForBooking}
        />

        {/* 6 Creative Cultural Wings */}
        <CulturalWings
          onOpenJoinModal={handleOpenJoinModal}
        />

        {/* Past Gala Photo Highlights Lightbox Gallery */}
        <FestiveGallery />

        {/* Leadership Executive Committee & Faculty Board */}
        <TeamBoard />
      </main>

      {/* Festive Footer */}
      <Footer
        onScrollToSection={handleScrollToSection}
        onOpenJoinModal={() => handleOpenJoinModal()}
      />

      {/* Ticket Pass Booking Modal */}
      {ticketModalEvent && (
        <TicketBookingModal
          event={ticketModalEvent}
          onClose={() => setTicketModalEvent(null)}
        />
      )}

      {/* Audition / Join Society Modal */}
      <JoinClubModal
        isOpen={isJoinModalOpen}
        initialWing={initialWingForJoin}
        onClose={() => setIsJoinModalOpen(false)}
      />
    </div>
  );
}
