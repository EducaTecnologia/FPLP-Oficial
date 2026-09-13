import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type Props = {
  children: React.ReactNode;
  requireAdmin?: boolean;
  requireAuth?: boolean;
};

export const ProtectedRoute: React.FC<Props> = ({
  children,
  requireAdmin = false,
  requireAuth = true,
}) => {
  const { user, loading, isAdmin, rolesReady, passwordRecoveryPending } = useAuth();
  const location = useLocation();

  if (loading || (user && !rolesReady)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <Loader2 className="animate-spin" size={28} />
          <span className="text-xs font-bold uppercase tracking-widest">Validando sessão...</span>
        </div>
      </div>
    );
  }

  if (passwordRecoveryPending) {
    const portal = requireAdmin || location.pathname.startsWith('/admin') ? 'admin' : 'athlete';
    return <Navigate to={`/redefinir-senha?portal=${portal}`} replace />;
  }

  if (requireAuth && !user) {
    const loginPath = requireAdmin ? '/admin/login' : '/login';
    return (
      <Navigate
        to={loginPath}
        replace
        state={{ from: location.pathname, reason: requireAdmin ? 'admin' : undefined }}
      />
    );
  }

  // Só bloqueia admin após papéis carregados (evita logout falso por corrida)
  if (requireAdmin && user && rolesReady && !isAdmin) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname, reason: 'admin' }}
      />
    );
  }

  return <>{children}</>;
};
