import { useState, useEffect, useCallback } from 'react';

/**
 * Dekoduje payload JWT bez weryfikacji (weryfikacja po stronie backendu).
 * Używamy tylko do odczytania roli i id użytkownika w UI.
 */
function decodeJwt(token) {
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    return decoded;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [token, setToken] = useState(() => sessionStorage.getItem('hd_token'));
  const [user, setUser] = useState(() => {
    const t = sessionStorage.getItem('hd_token');
    return t ? decodeJwt(t) : null;
  });

  const login = useCallback((jwt) => {
    sessionStorage.setItem('hd_token', jwt);
    setToken(jwt);
    setUser(decodeJwt(jwt));
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('hd_token');
    setToken(null);
    setUser(null);
  }, []);

  /* Nasłuchuj wymuszonego wylogowania (401 z API) */
  useEffect(() => {
    const handler = () => logout();
    window.addEventListener('hd:logout', handler);
    return () => window.removeEventListener('hd:logout', handler);
  }, [logout]);

  /* Sprawdź czy token nie wygasł przy montowaniu */
  useEffect(() => {
    if (token) {
      const decoded = decodeJwt(token);
      if (!decoded || decoded.exp * 1000 < Date.now()) {
        logout();
      }
    }
  }, [token, logout]);

  return {
    token,
    user,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'admin',
    login,
    logout,
  };
}
