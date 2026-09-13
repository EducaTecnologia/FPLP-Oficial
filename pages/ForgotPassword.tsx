import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ArrowRight, Mail, Loader2 } from 'lucide-react';
import { LOGO_URL } from '../constants';
import { useAuth } from '../context/AuthContext';

const ForgotPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const isAdminPortal = searchParams.get('portal') === 'admin';
  const loginPath = isAdminPortal ? '/admin/login' : '/login';

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const result = await resetPassword(email.trim(), {
      portal: isAdminPortal ? 'admin' : 'athlete',
    });
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setSent(true);
  };

  const BACKGROUND_IMAGE =
    'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgGWXKPR_nM0pokAH91_L8Pjxf40W5l0iT7INIYTxwDHucSPfS93TCmpaZ2CwqBYCCUi8zGxh8a2n_RpBqfD_XIH8m-w7oQB3mBTp_kHIJwtCQMHcUgU4MlMYt6fM-0YXoz8iJo5EJ7sgs_/s1600/esta%25C3%25A7%25C3%25A3o-das-docas-belem-do-para.jpg';

  return (
    <div className="min-h-screen w-full flex bg-gray-50">
      <div className="hidden lg:flex w-1/2 bg-[#050511] relative overflow-hidden flex-col justify-between p-16 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={BACKGROUND_IMAGE}
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
            alt="Belém do Pará - Estação das Docas"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0D47A1]/90 to-black/80"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10">
          <Link
            to={loginPath}
            className="inline-flex items-center space-x-2 text-white/50 hover:text-white transition-colors mb-12"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">Voltar para Login</span>
          </Link>
          <div className="mb-8">
            <img src={LOGO_URL} alt="FPLP" className="h-24 w-auto mb-8" />
            <h1 className="text-5xl font-oswald font-bold uppercase leading-tight mb-4">
              Recupere seu
              <br />
              <span className="text-fplp-red">acesso.</span>
            </h1>
            <p className="text-lg opacity-60 font-light max-w-md">
              {isAdminPortal
                ? 'Enviaremos o link de redefinição para retomar o acesso à plataforma administrativa.'
                : 'Não se preocupe. Enviaremos as instruções necessárias para você retomar o acesso à sua conta de atleta.'}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex gap-4">
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/5">
            <CheckCircle size={16} className="text-green-400" />
            <span className="text-xs font-bold uppercase tracking-wider">Processo Seguro</span>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-16 relative">
        <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl shadow-2xl border border-gray-100 animate-in slide-in-from-right duration-500 relative">
          <div className="lg:hidden absolute top-4 left-4">
            <Link
              to={loginPath}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-100 text-gray-500 hover:text-fplp-red transition-all"
            >
              <ArrowLeft size={16} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Login</span>
            </Link>
          </div>

          <div className="text-center mb-8 md:mb-10 pt-6 lg:pt-0">
            <div className="lg:hidden flex justify-center mb-6">
              <img src={LOGO_URL} alt="FPLP" className="h-14 w-auto" />
            </div>
            <h2 className="text-2xl md:text-3xl font-oswald font-bold uppercase text-gray-900 mb-2">
              Esqueceu a senha?
            </h2>
            <p className="text-xs md:text-sm text-gray-500">
              Digite seu e-mail cadastrado para receber o link de redefinição.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}
          {sent && (
            <div className="mb-4 rounded-lg border border-green-100 bg-green-50 px-3 py-2 text-xs text-green-700 font-medium">
              Se o e-mail existir na base, enviamos um link de recuperação. Verifique também a caixa de spam.
            </div>
          )}

          <form onSubmit={handleReset} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 ml-1">E-mail Cadastrado</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail size={18} className="text-gray-300 group-focus-within:text-fplp-blue transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplo@email.com"
                  required
                  className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-lg focus:ring-1 focus:ring-fplp-blue focus:border-fplp-blue block pl-11 p-3 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || sent}
              className="w-full text-white bg-[#050511] hover:bg-black font-bold rounded-lg text-sm px-5 py-4 text-center uppercase tracking-widest transition-all shadow-md flex items-center justify-center group disabled:opacity-75"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" /> Enviando...
                </span>
              ) : (
                <>
                  Enviar Link de Recuperação{' '}
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Lembrou sua senha?{' '}
              <Link to={loginPath} className="text-fplp-blue font-bold hover:underline">
                Voltar para Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
