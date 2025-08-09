import React, { createContext, useContext, useMemo, useState } from 'react';
import { Bell } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
}

interface NotificationContextType {
  notifications: NotificationItem[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  markAllRead: () => void;
}

const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  isOpen: false,
  setOpen: () => {},
  markAllRead: () => {},
});

const STORAGE_KEY = 'td_notifications_v1';

const initialNotifications: NotificationItem[] = [
  { id: 'n1', title: 'New Request', body: 'You received a new tutoring request (Physics).', time: '2m ago', unread: true },
  { id: 'n2', title: 'Reminder', body: 'Session with Ahmed today at 6:00 PM.', time: '1h ago', unread: true },
  { id: 'n3', title: 'Payment', body: 'Payment received for January.', time: '2d ago', unread: false },
];

export const NotificationDropdownProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try { return JSON.parse(raw) as NotificationItem[]; } catch {}
    }
    return initialNotifications;
  });

  const setOpen = (open: boolean) => setIsOpen(open);

  const markAllRead = () => {
    const next = notifications.map(n => ({ ...n, unread: false }));
    setNotifications(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const value = useMemo(() => ({ notifications, isOpen, setOpen, markAllRead }), [notifications, isOpen]);
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};

export const useNotifications = () => useContext(NotificationContext);

export const NotificationBell: React.FC = () => {
  const { notifications, isOpen, setOpen, markAllRead } = useNotifications();
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="relative z-[1001]">
      <button
        className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors"
        onClick={() => setOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Bell className="w-5 h-5 text-gray-600" />
        {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>}
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/40 ring-1 ring-black/5 z-[1000] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
            <div className="font-semibold">Notifications</div>
            <button className="text-sm/none underline-offset-2 hover:underline" onClick={markAllRead}>Mark all read</button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-sm text-gray-500">No notifications</div>
            ) : (
              notifications.map(n => (
                <div key={n.id} className={`px-4 py-3 border-b border-gray-100 last:border-0 ${n.unread ? 'bg-emerald-50/40' : 'bg-white/0'} hover:bg-emerald-50/60 transition-colors`}>
                  <div className="text-sm font-medium text-gray-900">{n.title}</div>
                  <div className="text-sm text-gray-600">{n.body}</div>
                  <div className="text-xs text-gray-400 mt-1">{n.time}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};


