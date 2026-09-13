import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Compatibilidade: redireciona URLs antigas com HashRouter (#/rota) para /rota.
 */
export function LegacyHashRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const { hash, search } = window.location;
    if (!hash.startsWith('#/')) return;
    const path = hash.slice(1); // "#/login" -> "/login"
    navigate(`${path}${search || ''}`, { replace: true });
    if (window.history.replaceState) {
      window.history.replaceState(null, '', `${path}${search || ''}`);
    }
  }, [navigate]);

  return null;
}
