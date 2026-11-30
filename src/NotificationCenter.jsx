
import { useEffect, useState } from "react";
import { ANNOUNCEMENTS } from "./data/clubData";

const STORAGE_KEY = "cultural-club-notifications";

function getSavedState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { read: [], dismissed: [] };
  } catch {
    return { read: [], dismissed: [] };
  }
}

function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);

  const [savedState, setSavedState] = useState(getSavedState);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedState)
      );
    } catch (error) {
      console.error("Could not save notification settings:", error);
    }
  }, [savedState]);

  const visibleNotifications = ANNOUNCEMENTS.filter(
    (notification) =>
      !savedState.dismissed.includes(notification.id)
  );

  const unreadCount = visibleNotifications.filter(
    (notification) =>
      !savedState.read.includes(notification.id)
  ).length;

  const markAsRead = (id) => {
    setSavedState((previous) => ({
      ...previous,
      read: previous.read.includes(id)
        ? previous.read
        : [...previous.read, id]
    }));
  };

  const markAllAsRead = () => {
    setSavedState((previous) => ({
      ...previous,
      read: [
        ...new Set([
          ...previous.read,
          ...visibleNotifications.map((notification) => notification.id)
        ])
      ]
    }));
  };

  const dismissNotification = (id) => {
    setSavedState((previous) => ({
      ...previous,
      dismissed: previous.dismissed.includes(id)
        ? previous.dismissed
        : [...previous.dismissed, id]
    }));
  };

  return (
    <div className="notification-center">

      {/* Notification Bell */}
      <button
        type="button"
        className="notification-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={isOpen}
      >
        <span className="notification-bell">♢</span>

        <span className="notification-bell-label">
          Notifications
        </span>

        {unreadCount > 0 && (
          <span className="notification-count">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="notification-panel">

          <div className="notification-panel-header">
            <div>
              <h3>Notifications</h3>
              <p>
                {unreadCount === 0
                  ? "You're all caught up!"
                  : `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`}
              </p>
            </div>

            <button
              type="button"
              className="notification-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close notifications"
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
              visibleNotifications.map((notification) => {
                const isRead = savedState.read.includes(
                  notification.id
                );

                return (
                  <div
                    key={notification.id}
                    className={`notification-item ${isRead ? "read" : "unread"}`}
                  >
                    <div className="notification-item-top">
                      <span className="notification-tag">
                        {notification.tag}
                      </span>

                      <span className="notification-date">
                        {notification.date}
                      </span>
                    </div>

                    <div className="notification-message">
                      <h4>
                        {!isRead && (
                          <span className="unread-dot" />
                        )}
                        {notification.title}
                      </h4>

                      <p>{notification.description}</p>
                    </div>

                    <div className="notification-actions">
                      {!isRead && (
                        <button
                          type="button"
                          onClick={() => markAsRead(notification.id)}
                        >
                          Mark as read
                        </button>
                      )}

                      <button
                        type="button"
                        className="dismiss-button"
                        onClick={() =>
                          dismissNotification(notification.id)
                        }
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
                <p>There are no new announcements right now.</p>
              </div>
            )}

          </div>

          <div className="notification-footer">
            Noël Cultural Society · Stay connected
          </div>

        </div>
      )}
    </div>
  );
}

export default NotificationCenter;
