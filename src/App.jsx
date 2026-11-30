import React, { useState, useEffect } from 'react';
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
import AuthModal from './components/AuthModal';
import { supabase, testDatabaseConnection } from './lib/supabase';

export default function App() {
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [ticketModalEvent, setTicketModalEvent] = useState(null);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [initialWingForJoin, setInitialWingForJoin] = useState('');

  // Authentication State
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [dbStatus, setDbStatus] = useState({ checking: true, connected: false });

  // Check auth session & test database connectivity on mount
  useEffect(() => {
    // 1. Test database connection
    testDatabaseConnection().then((res) => {
      setDbStatus({ checking: false, connected: res.ok, error: res.error });
      if (res.ok) {
        console.log('✅ Supabase database connected successfully (events table accessible).');
      } else {
        console.warn('⚠️ Supabase connection warning:', res.error);
      }
    });

    // 2. Restore active session if available
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // 3. Listen to auth state changes (login, logout, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  // Handle Logout
  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
    } catch (err) {
      console.error('Error signing out:', err.message);
    }
  };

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
        user={user}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onSignOut={handleSignOut}
        snowEnabled={snowEnabled}
        setSnowEnabled={setSnowEnabled}
        onOpenJoinModal={() => handleOpenJoinModal()}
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
          user={user}
          onClose={() => setTicketModalEvent(null)}
        />
      )}

      {/* Audition / Join Society Modal */}
      <JoinClubModal
        isOpen={isJoinModalOpen}
        initialWing={initialWingForJoin}
        user={user}
        onClose={() => setIsJoinModalOpen(false)}
      />

      {/* Supabase Authentication Modal (Sign In & Sign Up) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(authenticatedUser) => setUser(authenticatedUser)}
      />
    </div>
  );
}
