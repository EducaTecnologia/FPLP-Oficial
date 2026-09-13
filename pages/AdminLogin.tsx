import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Lock, ShieldCheck, ArrowLeft, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import { LOGO_URL } from '../constants';
import { useAuth } from '../context/AuthContext';

const ADMIN_ROLES = ['super_admin', 'secretario_tecnico', 'medico_avaliador', 'ouvidor'] as const;

/** Login exclusivo da Plataforma Administrativa */
const AdminLogin: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const {
    signIn,
    signOut,
    user,
    isAdmin,
    rolesReady,
    loading: authLoading,
    passwordRecoveryPending,
  } = useAuth();

  const fromPath = (location.state as { from?: string; reason?: string } | null)?.from;
  const adminReason = (location.state as { reason?: string } | null)?.reason === 'admin';

  useEffect(() => {
    if (authLoading || !rolesReady) return;
    if (passwordRecoveryPending) {
      navigate('/redefinir-senha?portal=admin', { replace: true });
      return;
    }
    // Já autenticado como admin → entra no painel
    if (user && isAdmin) {
      const safeFrom =
        fromPath && fromPath.startsWith('/admin') && fromPath !== '/admin/login'
          ? fromPath
          : '/admin';
      navigate(safeFrom, { replace: true });
    }
  }, [authLoading, rolesReady, user, isAdmin, passwordRecoveryPending, fromPath, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsFormLoading(true);

    try {
      const result = await signIn(email.trim(), password);
      if (result.error) {
        setError(result.error);
        return;
      }

      const roles = result.roles || [];
      const hasAdmin = roles.some((r) => (ADMIN_ROLES as readonly string[]).includes(r));

      if (!hasAdmin) {
        await signOut();
        setError('Sua conta não tem permissão administrativa. Use o login do atleta em /login.');
        return;
      }

      const safeFrom =
        fromPath && fromPath.startsWith('/admin') && fromPath !== '/admin/login'
          ? fromPath
          : '/admin';
      navigate(safeFrom, { replace: true });
    } finally {
      setIsFormLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-950">
      <div className="hidden lg:flex w-1/2 relative overflow-hidden flex-col justify-between p-16 text-white">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-fplp-blue via-[#050511] to-black"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

        <div className="relative z-10">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-white/50 hover:text-white transition-colors mb-12"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">Voltar para o site</span>
          </Link>
          <img src={LOGO_URL} alt="FPLP" className="h-20 w-auto mb-8" />
          <h1 className="text-5xl font-oswald font-bold uppercase leading-tight mb-4">
            Plataforma
            <br />
            <span className="text-fplp-red">Administrativa</span>
          </h1>
          <p className="text-lg opacity-70 font-light max-w-md">
            Gestão do portal, CMS, filiações, atletas, transparência e operações da Federação Paraense de Lutas e
            Paradesportos.
          </p>
        </div>

        <div className="relative z-10 flex gap-4">
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full border border-white/10">
            <ShieldCheck size={16} className="text-fplp-red" />
            <span className="text-xs font-bold uppercase tracking-wider">Acesso restrito</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full border border-white/10">
            <CheckCircle size={16} className="text-green-400" />
            <span className="text-xs font-bold uppercase tracking-wider">RBAC ativo</span>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-16">
        <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl shadow-2xl border border-slate-200">
          <div className="lg:hidden mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-fplp-red"
            >
              <ArrowLeft size={16} /> Voltar
            </Link>
          </div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-fplp-blue text-white mb-4">
              <ShieldCheck size={24} />
            </div>
            <h2 className="text-2xl md:text-3xl font-oswald font-bold uppercase text-gray-900 mb-2">
              Login Admin
            </h2>
            <p className="text-xs md:text-sm text-gray-500">Somente perfis autorizados da FPLP</p>
          </div>

          {(error || (adminReason && !user)) && (
            <div className="mb-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700 font-medium">
              {error || 'Acesso administrativo requer login com perfil de administrador.'}
            </div>
          )}

          {user && rolesReady && !isAdmin && (
            <div className="mb-4 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-xs text-amber-800 font-medium">
              Você está logado como atleta/filiado. Para administrar o site, use uma conta com perfil admin — ou{' '}
              <button
                type="button"
                className="underline font-bold"
                onClick={async () => {
                  await signOut();
                  setError(null);
                }}
              >
                sair desta conta
              </button>
              .
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 ml-1">E-mail institucional</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <ShieldCheck
                    size={18}
                    className="text-gray-300 group-focus-within:text-fplp-blue transition-colors"
                  />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  placeholder="seu.email@fplp.com.br"
                  className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-lg focus:ring-1 focus:ring-fplp-blue focus:border-fplp-blue block pl-11 p-3 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-bold uppercase text-gray-400">Senha</label>
                <Link
                  to="/esqueceu-senha?portal=admin"
                  className="text-[10px] md:text-xs font-bold text-fplp-blue hover:text-fplp-red transition-colors"
                >
                  Esqueceu a senha?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-300 group-focus-within:text-fplp-blue transition-colors" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-lg focus:ring-1 focus:ring-fplp-blue focus:border-fplp-blue block pl-11 pr-11 p-3 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-300 hover:text-gray-500"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isFormLoading || authLoading}
              className="w-full text-white bg-fplp-blue hover:bg-fplp-blue-600 font-bold rounded-lg text-sm px-5 py-4 text-center uppercase tracking-widest transition-all shadow-md flex items-center justify-center group disabled:opacity-75"
            >
              {isFormLoading ? (
                <div className="flex items-center space-x-2">
                  <Loader2 size={18} className="animate-spin" />
                  <span>Validando administrador...</span>
                </div>
              ) : (
                <>
                  Entrar no Admin{' '}
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-[10px] text-center text-gray-400">
            É atleta ou filiado?{' '}
            <Link to="/login" className="text-fplp-blue font-bold hover:underline">
              Ir para login do atleta
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
