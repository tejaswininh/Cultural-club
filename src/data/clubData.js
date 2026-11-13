export const CLUB_INFO = {
  name: "Noël Cultural Society",
  shortName: "Noël",
  tagline: "Celebrating Art, Igniting Stages, Spreading Joy",
  university: "Metropolitan University of Arts & Technology",
  festName: "Winter Bells & Yuletide Gala '26",
  festDates: "December 20 – 24, 2026",
  venue: "Central Lawns & University Grand Amphitheatre",
  stats: {
    membersCount: "250+",
    eventsOrganized: "45+",
    festFootfall: "12,000+",
    activeWings: "6 Wings"
  }
};

export const CULTURAL_WINGS = [
  {
    id: "music",
    name: "Aura · Music & Choir",
    icon: "Music",
    badge: "Vocal & Instrumental",
    description: "From classical symphony and soul-stirring choral harmonies to acoustic carols and high-energy rock bands.",
    lead: "Aarav Sharma & Clara D'Souza",
    rehearsalDays: "Tue & Fri · 5:00 PM",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80",
    tags: ["Acapella", "Orchestra", "Rock Band", "Carol Choir"]
  },
  {
    id: "dance",
    name: "Rhythm · Dance Troupe",
    icon: "Flame",
    badge: "Contemporary & Hip-Hop",
    description: "Electric choreographies, lyrical contemporary routines, street-style popping, and festive holiday flash mobs.",
    lead: "Rhea Sen & Kabir Mehra",
    rehearsalDays: "Mon & Thu · 5:30 PM",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&auto=format&fit=crop&q=80",
    tags: ["Freestyle", "Contemporary", "Flash Mob", "Duet"]
  },
  {
    id: "theatre",
    name: "Thespians · Drama & Mime",
    icon: "Drama",
    badge: "Stage & Street Plays",
    description: "Powerful stage plays, heartwarming holiday satires, Broadway adaptations, and poignant street theater.",
    lead: "Vikram Rathore & Sneha Bose",
    rehearsalDays: "Wed & Sat · 4:30 PM",
    image: "https://images.unsplash.com/photo-1469488865564-c2de10f69f96?w=800&auto=format&fit=crop&q=80",
    tags: ["Nukkad Natak", "Broadway", "Monologues", "Improv"]
  },
  {
    id: "arts",
    name: "Canvas & Craft · Fine Arts",
    icon: "Palette",
    badge: "Decor & Installations",
    description: "Transforming the campus into a winter wonderland with handcrafted installations, gingerbread villages, and live canvas painting.",
    lead: "Ananya Iyer & Leo Vance",
    rehearsalDays: "Sat · 2:00 PM",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80",
    tags: ["Origami", "Live Murals", "Festive Decor", "Sculpting"]
  },
  {
    id: "literary",
    name: "Quill & Ink · Literary Society",
    icon: "BookOpen",
    badge: "Poetry & Debates",
    description: "Winter slam poetry by the bonfire, parliamentary debates, trivia quiz bowls, and creative storytelling nights.",
    lead: "Tanvi Kulkarni",
    rehearsalDays: "Thu · 4:00 PM",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80",
    tags: ["Slam Poetry", "Debate", "Bonfire Stories", "Trivia"]
  },
  {
    id: "classical",
    name: "Nritya · Traditional Heritage",
    icon: "Sparkles",
    badge: "Folk & Classical",
    description: "Celebrating rich cultural folklore, classical fusion ensembles, and traditional rhythms from diverse cultures.",
    lead: "Madhav Nambiar",
    rehearsalDays: "Mon & Wed · 5:00 PM",
    image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=800&auto=format&fit=crop&q=80",
    tags: ["Kathak Fusion", "Folk Beats", "Carnatic Rhythm", "Costume Art"]
  }
];

export const UPCOMING_EVENTS = [
  {
    id: "carol-symphony",
    title: "Candlelight Carol Symphony & Choir Night",
    day: "Day 1 · Dec 20",
    time: "6:30 PM - 9:30 PM",
    venue: "St. Jude Memorial Chapel & Quadrangle",
    wing: "Music",
    category: "Music",
    price: "Free Admission",
    feeAmount: 0,
    spotsLeft: 42,
    badge: "Fest Opening",
    coverImage: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&auto=format&fit=crop&q=80",
    description: "An enchanting evening of 40-voice harmonic carols, acoustic strings, candlelight processions, and hot cocoa bar.",
    performer: "Noël 40-Piece Choir & Metropolitan String Quartet",
    includesPass: true,
    rules: [
      "Gates open at 5:45 PM; please be seated by 6:15 PM.",
      "Candles provided at entry.",
      "Dress code: Festive Formal or Warm Cozy."
    ]
  },
  {
    id: "frost-dance-battle",
    title: "Frostbite '26: All-Styles Street Dance Battle",
    day: "Day 2 · Dec 21",
    time: "4:00 PM - 8:30 PM",
    venue: "Central Lawns Open Stage",
    wing: "Dance",
    category: "Dance",
    price: "₹149 (Participant) / Free (Audience)",
    feeAmount: 149,
    spotsLeft: 18,
    badge: "High Energy",
    coverImage: "https://images.unsplash.com/photo-1545959570-a94486510a26?w=800&auto=format&fit=crop&q=80",
    description: "1v1 and 3v3 dance battles judged by national choreographers. Hip-hop, popping, locking, waacking, and holiday fusion beats.",
    performer: "Judge Panel: RedBull BC One Finalists & Rhythm Troupe",
    includesPass: true,
    rules: [
      "Battle cyphers start promptly at 4:30 PM.",
      "Track submissions must be MP3 on USB drive.",
      "Cash prize pool: ₹25,000 + Holiday Trophy."
    ]
  },
  {
    id: "winter-theatre-play",
    title: "The Nutcracker & The Clockmaker's Secret",
    day: "Day 3 · Dec 22",
    time: "6:00 PM - 8:45 PM",
    venue: "Main Auditorium (Air Conditioned)",
    wing: "Theatre",
    category: "Drama",
    price: "₹99 (Student Pass)",
    feeAmount: 99,
    spotsLeft: 34,
    badge: "Stage Play",
    coverImage: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&auto=format&fit=crop&q=80",
    description: "A theatrical winter spectacle blending classic folklore with contemporary comedic twists, orchestral backing, and handcrafted set pieces.",
    performer: "Thespians Drama Society (Cast of 28 Actors)",
    includesPass: true,
    rules: [
      "Reserved seating on first-come-first-serve basis.",
      "Photography allowed without flash.",
      "Running time: 2 hours with 15-minute intermission."
    ]
  },
  {
    id: "gingerbread-artisan",
    title: "Artisan Lane & Giant Gingerbread Village Workshop",
    day: "Day 4 · Dec 23",
    time: "11:00 AM - 4:00 PM",
    venue: "Fine Arts Pavilion & Studio Gardens",
    wing: "Fine Arts",
    category: "Arts",
    price: "₹199 (Includes DIY Materials Kit)",
    feeAmount: 199,
    spotsLeft: 12,
    badge: "Hands-on",
    coverImage: "https://images.unsplash.com/photo-1543257580-7269da773bf5?w=800&auto=format&fit=crop&q=80",
    description: "Clay sculpting, holiday wreath crafting, gingerbread house decorating contest, and live canvas speed painting.",
    performer: "Guided by Fine Arts Faculty & Canvas Wing",
    includesPass: true,
    rules: [
      "All craft materials and edible decorations provided.",
      "Take home your holiday wreath and miniature gingerbread house.",
      "Best design wins the 'Master Artisan' trophy."
    ]
  },
  {
    id: "bonfire-poetry",
    title: "Poetry by the Fireplace: Spoken Word & Acoustic Jam",
    day: "Day 4 · Dec 23",
    time: "7:00 PM - 10:00 PM",
    venue: "Pine Grove Bonfire Circle",
    wing: "Literary",
    category: "Literary",
    price: "Free Entry",
    feeAmount: 0,
    spotsLeft: 55,
    badge: "Acoustic",
    coverImage: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&auto=format&fit=crop&q=80",
    description: "Gather around crackling cedar bonfires for original poetry, winter folklore storytelling, marshmallows roasting, and soft acoustic jams.",
    performer: "Quill Society & Guest Campus Poets",
    includesPass: true,
    rules: [
      "Open mic slots available upon on-spot check-in.",
      "Warm blankets and cider served at 8:00 PM.",
      "Strict zero-waste policy."
    ]
  },
  {
    id: "rock-gala-finale",
    title: "The Yuletide Rock Gala: Battle of the Bands & DJ Jam",
    day: "Day 5 · Dec 24",
    time: "5:30 PM - 10:30 PM",
    venue: "Grand Amphitheatre Arena",
    wing: "Music",
    category: "Grand Finale",
    price: "₹249 (Gala Pass + Feast Coupon)",
    feeAmount: 249,
    spotsLeft: 80,
    badge: "Grand Finale",
    coverImage: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80",
    description: "The massive festival finale! Top 6 college bands battle live, followed by an EDM snow shower countdown and the Annual Cultural Awards Ceremony.",
    performer: "Headline Band: Crimson Horizon + DJ FrostByte",
    includesPass: true,
    rules: [
      "Valid Student/College ID required at security.",
      "Includes 1 Complimentary Christmas Feast Token.",
      "Laser and artificial snow FX during the countdown."
    ]
  }
];

export const FEST_SCHEDULE = [
  {
    day: "Day 1",
    date: "Dec 20, 2026",
    theme: "The Noel Awakening & Choir Fest",
    items: [
      { time: "10:00 AM", event: "Opening Ceremony & Brass Band Procession", venue: "Admin Plaza" },
      { time: "01:30 PM", event: "Acoustic Solo & Duet Prelims", venue: "Mini Audi" },
      { time: "06:30 PM", event: "Candlelight Carol Symphony & Choir Night", venue: "St. Jude Chapel" },
      { time: "09:30 PM", event: "Christmas Lights Switch-On & Hot Cocoa Social", venue: "Quadrangle" }
    ]
  },
  {
    day: "Day 2",
    date: "Dec 21, 2026",
    theme: "Frost Dance & Rhythm Arena",
    items: [
      { time: "11:00 AM", event: "Classical & Folk Solo Showcase", venue: "Amphitheatre" },
      { time: "02:00 PM", event: "Western Duet & Group Prelims", venue: "Indoor Sports Complex" },
      { time: "04:00 PM", event: "Frostbite '26: All-Styles Street Dance Battle", venue: "Central Lawns Stage" },
      { time: "08:30 PM", event: "Campus Flash Mob & DJ Cypher", venue: "Student Center" }
    ]
  },
  {
    day: "Day 3",
    date: "Dec 22, 2026",
    theme: "Dramatics & Theatrical Lights",
    items: [
      { time: "10:30 AM", event: "Nukkad Natak (Street Play Championship)", venue: "University Fountain Plaza" },
      { time: "02:30 PM", event: "Mono-act & Standup Comedy Extravaganza", venue: "Seminar Hall 1" },
      { time: "06:00 PM", event: "The Nutcracker & The Clockmaker's Secret", venue: "Main Auditorium" },
      { time: "09:00 PM", event: "Mime & Silent Cinema Tribute", venue: "Open Air Theatre" }
    ]
  },
  {
    day: "Day 4",
    date: "Dec 23, 2026",
    theme: "Artisan Fair, Poetry & Bonfire",
    items: [
      { time: "11:00 AM", event: "Artisan Lane & Giant Gingerbread Village Workshop", venue: "Fine Arts Pavilion" },
      { time: "03:00 PM", event: "National Youth Holiday Debate Finals", venue: "Senate Hall" },
      { time: "07:00 PM", event: "Poetry by the Fireplace: Spoken Word & Acoustic Jam", venue: "Pine Grove Circle" },
      { time: "10:00 PM", event: "Midnight Carol Singing (Secret Santa Exchange)", venue: "Hostel Lawns" }
    ]
  },
  {
    day: "Day 5",
    date: "Dec 24, 2026",
    theme: "The Grand Yuletide Rock Gala",
    items: [
      { time: "01:00 PM", event: "Alumni Meet & Fellowship Lunch", venue: "Guest House Dining" },
      { time: "03:30 PM", event: "Annual Cultural Excellence Awards 2026", venue: "Main Auditorium" },
      { time: "05:30 PM", event: "Battle of the Bands Championship", venue: "Grand Amphitheatre" },
      { time: "09:00 PM", event: "Artificial Snow Countdown & DJ FrostByte Set", venue: "Grand Amphitheatre" }
    ]
  }
];

export const GALLERY_IMAGES = [
  {
    title: "Candlelight Carol Choir",
    category: "Music",
    year: "Gala '25",
    url: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&auto=format&fit=crop&q=80",
    caption: "Over 600 students joined the candlelight carols in the frost-dusted courtyard."
  },
  {
    title: "Nutcracker Theatrical Stage",
    category: "Theatre",
    year: "Gala '25",
    url: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&auto=format&fit=crop&q=80",
    caption: "Handmade grandfather clock props and vintage velvet costuming by Canvas & Craft."
  },
  {
    title: "All-Styles Street Battle",
    category: "Dance",
    year: "Gala '25",
    url: "https://images.unsplash.com/photo-1545959570-a94486510a26?w=800&auto=format&fit=crop&q=80",
    caption: "Rhythm Troupe finalists lighting up the central circle under fairy lights."
  },
  {
    title: "Winter Bonfire & Acoustic Jam",
    category: "Literary",
    year: "Gala '25",
    url: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&auto=format&fit=crop&q=80",
    caption: "Spoken word poetry and acoustic guitars under starlit winter pine canopies."
  },
  {
    title: "Handcrafted Holiday Decor & Wreaths",
    category: "Fine Arts",
    year: "Gala '25",
    url: "https://images.unsplash.com/photo-1543257580-7269da773bf5?w=800&auto=format&fit=crop&q=80",
    caption: "1,200 meters of cedar garlands and fairy lights strung by 70 student volunteers."
  },
  {
    title: "Midnight Snowfall Countdown",
    category: "Grand Finale",
    year: "Gala '25",
    url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80",
    caption: "5,000 attendees cheering as the artificial snow machines erupted on Christmas Eve."
  }
];

export const COMMITTEE_TEAM = [
  {
    name: "Devika Menon",
    role: "President · Cultural Club",
    department: "4th Year · Architecture",
    badge: "Core Leadership",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    quote: "Art is the pulse of our campus, and Christmas brings out our warmest harmony."
  },
  {
    name: "Rohan Varma",
    role: "Vice President & Fest Director",
    department: "4th Year · Computer Science",
    badge: "Fest Head",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    quote: "Directing 120+ student volunteers to build a winter gala you will never forget."
  },
  {
    name: "Claire Bennett",
    role: "General Secretary",
    department: "3rd Year · Performing Arts",
    badge: "Operations",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80",
    quote: "Bridging departments and ensuring every musician, dancer, and poet has their stage."
  },
  {
    name: "Dr. Evelyn Joseph",
    role: "Faculty Patron & Mentor",
    department: "Professor of Literature & Humanities",
    badge: "Faculty Advisor",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
    quote: "Cultivating empathy and collaborative brilliance through the performing arts."
  }
];

export const ANNOUNCEMENTS = [
  {
    id: 1,
    tag: "Auditions Open",
    date: "Dec 05",
    urgent: true,
    title: "Carol Choir & Lead Vocalist Auditions · Slot 2 Announced",
    description: "Auditions for Soprano, Tenor, and Bass vocalists for the Candlelight Symphony will take place this Thursday at Chapel Hall."
  },
  {
    id: 2,
    tag: "Fest Notice",
    date: "Dec 08",
    urgent: false,
    title: "Early Bird Passes for 'The Yuletide Rock Gala' Now Live",
    description: "Reserve your seat passes early to receive complimentary Christmas Feast vouchers and festive club merch stickers."
  },
  {
    id: 3,
    tag: "Volunteer Call",
    date: "Dec 10",
    urgent: false,
    title: "Winter Campus Decor Team: Volunteers Meet & Greet",
    description: "Join the Canvas & Craft wing to help assemble the 20-foot campus pine tree and fairy light arches this Saturday."
  }
];
