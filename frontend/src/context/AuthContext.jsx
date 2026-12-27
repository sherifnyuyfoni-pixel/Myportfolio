import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ssn_admin_token');
    const user = localStorage.getItem('ssn_admin_user');
    if (token && user) {
      setAdmin(JSON.parse(user));
    }
    setLoading(false);
  }, []);

  function login(token, user) {
    localStorage.setItem('ssn_admin_token', token);
    localStorage.setItem('ssn_admin_user', JSON.stringify(user));
    setAdmin(user);
  }

  function logout() {
    localStorage.removeItem('ssn_admin_token');
    localStorage.removeItem('ssn_admin_user');
    setAdmin(null);
  }

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
