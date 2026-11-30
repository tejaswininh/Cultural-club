
import { useEffect, useState } from "react";
import EventSearch from "./EventSearch";
import { UPCOMING_EVENTS } from "./data/clubData";

const STORAGE_KEY = "cultural-club-notifications";

function getSavedState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? JSON.parse(saved)
      : { read: [], dismissed: [] };
  } catch {
    return { read: [], dismissed: [] };
  }
}

function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [savedState, setSavedState] = useState(getSavedState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
  }, [savedState]);

  // Use existing event data as notifications
  const notifications = UPCOMING_EVENTS.map((event) => ({
    id: event.id,
    title: event.title,
    description: event.description,
    tag: event.category,
    date: event.day,
  }));

  const visibleNotifications = notifications.filter(
    (item) => !savedState.dismissed.includes(item.id)
  );

  const unreadCount = visibleNotifications.filter(
    (item) => !savedState.read.includes(item.id)
  ).length;

  const markAsRead = (id) => {
    setSavedState((previous) => ({
      ...previous,
      read: [...new Set([...previous.read, id])],
    }));
  };

  const markAllAsRead = () => {
    setSavedState((previous) => ({
      ...previous,
      read: [
        ...new Set([
          ...previous.read,
          ...visibleNotifications.map((item) => item.id),
        ]),
      ],
    }));
  };

  const dismissNotification = (id) => {
    setSavedState((previous) => ({
      ...previous,
      dismissed: [...new Set([...previous.dismissed, id])],
    }));
  };

  return (
    <div className="notification-center">
      <button
        type="button"
        className="notification-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
      >
        <span className="notification-bell">🔔</span>
        <span className="notification-bell-label">
          Notifications
        </span>

        {unreadCount > 0 && (
          <span className="notification-count">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="notification-panel">
          <div className="notification-panel-header">
            <div>
              <h3>Notifications</h3>
              <p>
                {unreadCount === 0
                  ? "You're all caught up!"
                  : `${unreadCount} unread notifications`}
              </p>
            </div>

            <button
              type="button"
              className="notification-close"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              className="mark-all-read"
              onClick={markAllAsRead}
            >
              Mark all as read
            </button>
          )}

          <div className="notification-list">
            {visibleNotifications.length > 0 ? (
              visibleNotifications.map((item) => {
                const isRead = savedState.read.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className={`notification-item ${
                      isRead ? "read" : "unread"
                    }`}
                  >
                    <div className="notification-item-top">
                      <span className="notification-tag">
                        {item.tag}
                      </span>
                      <span className="notification-date">
                        {item.date}
                      </span>
                    </div>

                    <div className="notification-message">
                      <h4>
                        {!isRead && (
                          <span className="unread-dot" />
                        )}
                        {item.title}
                      </h4>
                      <p>{item.description}</p>
                    </div>

                    <div className="notification-actions">
                      {!isRead && (
                        <button
                          type="button"
                          onClick={() => markAsRead(item.id)}
                        >
                          Mark as read
                        </button>
                      )}

                      <button
                        type="button"
                        className="dismiss-button"
                        onClick={() => dismissNotification(item.id)}
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="notification-empty">
                <span>✦</span>
                <h4>All caught up!</h4>
                <p>No announcements available.</p>
              </div>
            )}
          </div>

          <div className="notification-footer">
            Cultural Club · Stay Connected
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <main>
      <div className="notification-toolbar">
        <NotificationCenter />
      </div>

      <EventSearch />
    </main>
  );
}

export default App;
