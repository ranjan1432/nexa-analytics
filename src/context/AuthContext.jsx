import { createContext, useContext, useState } from 'react';
import { storage } from '../utils/storage';

/**
 * Frontend Demo Authentication Context.
 * NOTE: This is strictly for frontend demonstration and portfolio showcase purposes.
 * It is NOT production-grade server authentication and does not verify credentials against a backend.
 */
const AuthContext = createContext(null);

const DEMO_EMAIL = 'admin@nexa.com';
const DEMO_PASS = 'Nexa@123';

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    const persisted = storage.get('auth_session', null);
    if (persisted?.isAuthenticated) return persisted;
    const tempSession = storage.getSession('auth_session', null);
    if (tempSession?.isAuthenticated) return tempSession;
    return null;
  });

  const login = async ({ email, password, remember }) => {
    // Brief simulated latency for realistic loading UI feedback
    await new Promise((resolve) => setTimeout(resolve, 550));

    const normalizedEmail = String(email || '').trim().toLowerCase();
    const storedDemoPass = storage.get('demo_password', DEMO_PASS);

    if (normalizedEmail !== DEMO_EMAIL || password !== storedDemoPass) {
      throw new Error('Invalid email or password. Use admin@nexa.com / Nexa@123.');
    }

    const newSession = {
      isAuthenticated: true,
      email: DEMO_EMAIL,
      role: 'Admin',
      loggedInAt: new Date().toISOString(),
    };

    if (remember) {
      storage.set('auth_session', newSession);
      storage.removeSession('auth_session');
    } else {
      storage.setSession('auth_session', newSession);
      storage.remove('auth_session');
    }

    setSession(newSession);
    return newSession;
  };

  const logout = () => {
    storage.remove('auth_session');
    storage.removeSession('auth_session');
    setSession(null);
  };

  const updateDemoPassword = (currentPassword, newPassword) => {
    const storedDemoPass = storage.get('demo_password', DEMO_PASS);
    if (currentPassword !== storedDemoPass) {
      throw new Error('Current password is incorrect.');
    }
    storage.set('demo_password', newPassword);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: Boolean(session?.isAuthenticated),
        login,
        logout,
        updateDemoPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
