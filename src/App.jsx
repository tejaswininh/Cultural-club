
import { useState } from "react";
import { UPCOMING_EVENTS } from "./data/clubData";

function EventSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Music",
    "Dance",
    "Drama",
    "Arts",
    "Literary",
    "Grand Finale"
  ];

  const filteredEvents = UPCOMING_EVENTS.filter((event) => {
    const searchContent = [
      event.title,
      event.description,
      event.category,
      event.wing,
      event.performer
    ].join(" ").toLowerCase();

    const matchesSearch = searchContent.includes(
      searchTerm.trim().toLowerCase()
    );

    const matchesCategory =
      selectedCategory === "All" ||
      event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section id="discover-events" className="event-search-section">

      <div className="event-search-header">
        <span className="event-search-label">FIND YOUR EXPERIENCE</span>
        <h2>Discover Events</h2>
        <p>Find your next favourite campus experience.</p>
      </div>

      <input
        type="text"
        placeholder="Search events, activities, performers..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="event-search-input"
      />

      <div className="event-filter-buttons">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={
              selectedCategory === category
                ? "filter-btn active"
                : "filter-btn"
            }
          >
            {category}
          </button>
        ))}
      </div>

      <p className="event-result-count">
        {filteredEvents.length} events found
      </p>

      <div className="event-results">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div className="search-event-card" key={event.id}>

              <img
                src={event.coverImage}
                alt={event.title}
              />

              <div className="search-event-content">

                <span className="event-category">
                  {event.category}
                </span>

                <h3>{event.title}</h3>

                <p>{event.description}</p>

                <div className="event-details">
                  <span>{event.day}</span>
                  <span>{event.time}</span>
                  <span>{event.price}</span>
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="no-events">
            <h3>No events found!</h3>
            <p>Try another keyword or select a different category.</p>
            <button
              className="filter-btn active"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

    </section>
  );
}

export default EventSearch;
