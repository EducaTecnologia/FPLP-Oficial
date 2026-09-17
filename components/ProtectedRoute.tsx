import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type Props = {
  children: React.ReactNode;
  requireAdmin?: boolean;
  requireAuth?: boolean;
  /** Exige cadastro de atleta vinculado (área do filiado) */
  requireAthlete?: boolean;
};

export const ProtectedRoute: React.FC<Props> = ({
  children,
  requireAdmin = false,
  requireAuth = true,
  requireAthlete = false,
}) => {
  const {
    user,
    loading,
    isAdmin,
    isAthlete,
    hasAthleteProfile,
    rolesReady,
    athleteProfileReady,
    passwordRecoveryPending,
    signOut,
  } = useAuth();
  const location = useLocation();

  const athleteBlocked =
    !!requireAthlete &&
    !!user &&
    athleteProfileReady &&
    (!isAthlete || !hasAthleteProfile);

  useEffect(() => {
    if (athleteBlocked) {
      void signOut();
    }
  }, [athleteBlocked, signOut]);

  if (loading || (user && (!rolesReady || (requireAthlete && !athleteProfileReady)))) {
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

  if (requireAdmin && user && rolesReady && !isAdmin) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname, reason: 'admin' }}
      />
    );
  }

  if (athleteBlocked) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          reason: 'no_athlete',
          message:
            'É necessário concluir o cadastro de atleta antes de acessar a área do filiado.',
        }}
      />
    );
  }

  return <>{children}</>;
};
