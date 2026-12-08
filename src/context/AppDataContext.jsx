import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_PREFERENCES,
  DEFAULT_PROFILE,
  INITIAL_ACTIVITY,
  INITIAL_NOTIFICATIONS,
  INITIAL_TRANSACTIONS,
  INITIAL_USERS,
} from '../data/demoData';
import { storage } from '../utils/storage';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [users, setUsers] = useState(() => storage.get('users', INITIAL_USERS));
  const [transactions] = useState(() => storage.get('transactions', INITIAL_TRANSACTIONS));
  const [notifications, setNotifications] = useState(() =>
    storage.get('notifications', INITIAL_NOTIFICATIONS)
  );
  const [activities, setActivities] = useState(() => storage.get('activities', INITIAL_ACTIVITY));
  const [profile, setProfile] = useState(() => storage.get('profile', DEFAULT_PROFILE));
  const [preferences, setPreferences] = useState(() =>
    storage.get('preferences', DEFAULT_PREFERENCES)
  );
  const [dateRange, setDateRange] = useState(() => storage.get('date_range', '30d'));

  useEffect(() => {
    storage.set('users', users);
  }, [users]);

  useEffect(() => {
    storage.set('notifications', notifications);
  }, [notifications]);

  useEffect(() => {
    storage.set('activities', activities);
  }, [activities]);

  useEffect(() => {
    storage.set('profile', profile);
  }, [profile]);

  useEffect(() => {
    storage.set('preferences', preferences);
  }, [preferences]);

  useEffect(() => {
    storage.set('date_range', dateRange);
  }, [dateRange]);

  const prependActivity = (entry) => {
    setActivities((prev) => [{ id: `act-${Date.now()}`, time: 'Just now', ...entry }, ...prev].slice(0, 12));
  };

  // Users CRUD
  const addUser = (userData) => {
    const newUser = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: userData.name.trim(),
      email: userData.email.trim().toLowerCase(),
      role: userData.role,
      status: userData.status,
      registeredAt: new Date().toISOString().split('T')[0],
    };
    setUsers((prev) => [newUser, ...prev]);
    prependActivity({
      type: 'user',
      title: `New user added: ${newUser.name}`,
      description: `Role assigned: ${newUser.role} • Status: ${newUser.status}`,
    });
    return newUser;
  };

  const updateUser = (id, updates) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? {
              ...u,
              name: updates.name.trim(),
              email: updates.email.trim().toLowerCase(),
              role: updates.role,
              status: updates.status,
            }
          : u
      )
    );
  };

  const deleteUser = (id) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (target) {
      prependActivity({
        type: 'user',
        title: `User removed: ${target.name}`,
        description: `Removed from workspace directory`,
      });
    }
  };

  // Notifications Actions
  const markAsRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  // Settings Actions
  const updateProfile = (nextProfile) => {
    setProfile((prev) => ({ ...prev, ...nextProfile }));
  };

  const updatePreferences = (nextPrefs) => {
    setPreferences((prev) => ({ ...prev, ...nextPrefs }));
  };

  return (
    <AppDataContext.Provider
      value={{
        users,
        addUser,
        updateUser,
        deleteUser,
        transactions,
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        activities,
        profile,
        updateProfile,
        preferences,
        updatePreferences,
        dateRange,
        setDateRange,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used inside AppDataProvider');
  return ctx;
}
