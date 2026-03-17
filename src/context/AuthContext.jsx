import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

/**
 * AuthProvider — manages authentication state.
 * Persists logged-in user to localStorage.
 * In production, replace with real API calls.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('resumeai_user');
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('resumeai_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('resumeai_user');
    }
  }, [user]);

  /** Simulate login — in production, call your auth API */
  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email || !password) {
          reject(new Error('Please fill in all fields'));
          return;
        }
        // Accept any valid-looking email/password combo
        if (password.length < 4) {
          reject(new Error('Invalid credentials'));
          return;
        }
        const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        const newUser = { name, email, role: 'HR Admin' };
        setUser(newUser);
        resolve(newUser);
      }, 800);
    });
  };

  /** Simulate signup */
  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!name || !email || !password) {
          reject(new Error('Please fill in all fields'));
          return;
        }
        if (password.length < 6) {
          reject(new Error('Password must be at least 6 characters'));
          return;
        }
        if (!email.includes('@')) {
          reject(new Error('Please enter a valid email'));
          return;
        }
        const newUser = { name, email, role: 'HR Admin' };
        setUser(newUser);
        resolve(newUser);
      }, 800);
    });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

/** Hook for consuming auth context */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
