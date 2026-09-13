import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2, Lock, ShieldCheck, CheckCircle } from 'lucide-react';
import { LOGO_URL } from '../constants';
import { useAuth } from '../context/AuthContext';

/** Define / redefine senha após convite ou e-mail de recuperação. */
const UpdatePassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const isAdminPortal = searchParams.get('portal') === 'admin';
  const loginPath = isAdminPortal ? '/admin/login' : '/login';
  const successPath = isAdminPortal ? '/admin' : '/dashboard';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const navigate = useNavigate();
  const { user, loading: authLoading, isAdmin, updatePassword, passwordRecoveryPending, clearPasswordRecovery } =
    useAuth();

  useEffect(() => {
    if (authLoading) return;
    // Sem sessão (link inválido/expirado), orientar a pedir novo e-mail
    if (!user) {
      setError('Link inválido ou expirado. Solicite um novo e-mail de recuperação ou convite.');
    }
  }, [authLoading, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!user) {
      setError('Sessão ausente. Abra novamente o link do e-mail.');
      return;
    }
    if (password.length < 8) {
      setError('A senha deve ter no mínimo 8 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('A confirmação não confere com a nova senha.');
      return;
    }

    setLoading(true);
    const result = await updatePassword(password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    clearPasswordRecovery();
    setDone(true);

    window.setTimeout(() => {
      if (isAdminPortal || isAdmin) {
        navigate(isAdmin ? '/admin' : loginPath, { replace: true });
      } else {
        navigate(successPath, { replace: true });
      }
    }, 1200);
  };

  return (
    <div className={`min-h-screen w-full flex ${isAdminPortal ? 'bg-slate-950' : 'bg-gray-50'}`}>
      <div
        className={`hidden lg:flex w-1/2 relative overflow-hidden flex-col justify-between p-16 text-white ${
          isAdminPortal ? '' : 'bg-[#050511]'
        }`}
      >
        <div
          className={`absolute inset-0 z-0 ${
            isAdminPortal
              ? 'bg-gradient-to-br from-fplp-blue via-[#050511] to-black'
              : 'bg-gradient-to-br from-[#0D47A1]/90 to-black/80'
          }`}
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />

        <div className="relative z-10">
          <Link
            to={loginPath}
            className="inline-flex items-center space-x-2 text-white/50 hover:text-white transition-colors mb-12"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">Voltar para Login</span>
          </Link>
          <img src={LOGO_URL} alt="FPLP" className="h-20 w-auto mb-8" />
          <h1 className="text-5xl font-oswald font-bold uppercase leading-tight mb-4">
            {isAdminPortal ? (
              <>
                Defina sua
                <br />
                <span className="text-fplp-red">senha admin</span>
              </>
            ) : (
              <>
                Redefina seu
                <br />
                <span className="text-fplp-red">acesso</span>
              </>
            )}
          </h1>
          <p className="text-lg opacity-70 font-light max-w-md">
            {isAdminPortal
              ? 'Conclua o convite ou a recuperação de senha para entrar na plataforma administrativa da FPLP.'
              : 'Crie uma nova senha segura para voltar à área do atleta.'}
          </p>
        </div>

        <div className="relative z-10 flex gap-4">
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full border border-white/10">
            <ShieldCheck size={16} className="text-fplp-red" />
            <span className="text-xs font-bold uppercase tracking-wider">Link seguro</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full border border-white/10">
            <CheckCircle size={16} className="text-green-400" />
            <span className="text-xs font-bold uppercase tracking-wider">Auth Supabase</span>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-16">
        <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl shadow-2xl border border-slate-200">
          <div className="text-center mb-8">
            <div
              className={`inline-flex items-center justify-center w-12 h-12 rounded-xl text-white mb-4 ${
                isAdminPortal ? 'bg-fplp-blue' : 'bg-[#050511]'
              }`}
            >
              <Lock size={22} />
            </div>
            <h2 className="text-2xl md:text-3xl font-oswald font-bold uppercase text-gray-900 mb-2">
              {passwordRecoveryPending || isAdminPortal ? 'Definir nova senha' : 'Atualizar senha'}
            </h2>
            <p className="text-xs md:text-sm text-gray-500">
              Escolha uma senha com no mínimo 8 caracteres.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700 font-medium">
              {error}{' '}
              {!user && (
                <Link to={`/esqueceu-senha${isAdminPortal ? '?portal=admin' : ''}`} className="underline font-bold">
                  Pedir novo link
                </Link>
              )}
            </div>
          )}

          {done && (
            <div className="mb-4 rounded-lg border border-green-100 bg-green-50 px-3 py-2 text-xs text-green-700 font-medium">
              Senha atualizada. Redirecionando…
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 ml-1">Nova senha</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-300 group-focus-within:text-fplp-blue transition-colors" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  disabled={!user || loading || done || authLoading}
                  className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-lg focus:ring-1 focus:ring-fplp-blue focus:border-fplp-blue block pl-11 pr-11 p-3 outline-none transition-all disabled:opacity-60"
                  placeholder="••••••••"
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

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 ml-1">Confirmar senha</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-300 group-focus-within:text-fplp-blue transition-colors" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  disabled={!user || loading || done || authLoading}
                  className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-lg focus:ring-1 focus:ring-fplp-blue focus:border-fplp-blue block pl-11 p-3 outline-none transition-all disabled:opacity-60"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!user || loading || done || authLoading}
              className={`w-full text-white font-bold rounded-lg text-sm px-5 py-4 text-center uppercase tracking-widest transition-all shadow-md flex items-center justify-center group disabled:opacity-75 ${
                isAdminPortal ? 'bg-fplp-blue hover:bg-fplp-blue-600' : 'bg-[#050511] hover:bg-black'
              }`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={18} className="animate-spin" /> Salvando…
                </span>
              ) : (
                <>
                  Salvar senha <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-[10px] text-center text-gray-400">
            Já tem senha?{' '}
            <Link to={loginPath} className="text-fplp-blue font-bold hover:underline">
              Ir para o login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UpdatePassword;
