import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Lock, User, ArrowLeft, CheckCircle, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { LOGO_URL } from '../constants';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const [isAdminLoading, setIsAdminLoading] = useState(false);
  const [email, setEmail] = useState('admin@fplp.com.br');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, isAdmin, refreshRoles } = useAuth();

  const fromPath = (location.state as { from?: string; reason?: string } | null)?.from;
  const adminReason = (location.state as { reason?: string } | null)?.reason === 'admin';

  const isAdminRole = (roles: string[]) =>
    roles.some((r) =>
      ['super_admin', 'secretario_tecnico', 'medico_avaliador', 'ouvidor'].includes(r)
    );

  const redirectAfterLogin = async (preferAdmin = false) => {
    const roles = await refreshRoles();
    const admin = isAdminRole(roles);
    if (preferAdmin || fromPath?.includes('admin') || adminReason) {
      if (!admin) {
        setError('Sua conta não tem permissão administrativa.');
        return;
      }
      navigate('/admin', { replace: true });
      return;
    }
    if (admin && email.toLowerCase().includes('admin')) {
      navigate('/admin', { replace: true });
      return;
    }
    navigate(fromPath && fromPath !== '/login' ? fromPath : '/dashboard', { replace: true });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsFormLoading(true);
    const result = await signIn(email.trim(), password);
    setIsFormLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    await redirectAfterLogin();
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setIsGoogleLoading(true);
    setIsGoogleLoading(false);
    setError('Login com Google ainda não está habilitado no projeto Supabase. Use e-mail e senha.');
  };

  const handleAdminAccess = async () => {
    setError(null);
    if (!password) {
      setError('Informe a senha do administrador e clique em Entrar, ou use o botão após autenticar.');
      setEmail('admin@fplp.com.br');
      return;
    }
    setIsAdminLoading(true);
    const result = await signIn(email.trim() || 'admin@fplp.com.br', password);
    if (result.error) {
      setIsAdminLoading(false);
      setError(result.error);
      return;
    }
    await redirectAfterLogin(true);
    setIsAdminLoading(false);
  };

  const BACKGROUND_IMAGE = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgGWXKPR_nM0pokAH91_L8Pjxf40W5l0iT7INIYTxwDHucSPfS93TCmpaZ2CwqBYCCUi8zGxh8a2n_RpBqfD_XIH8m-w7oQB3mBTp_kHIJwtCQMHcUgU4MlMYt6fM-0YXoz8iJo5EJ7sgs_/s1600/esta%25C3%25A7%25C3%25A3o-das-docas-belem-do-para.jpg";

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
           <Link to="/" className="inline-flex items-center space-x-2 text-white/50 hover:text-white transition-colors mb-12">
              <ArrowLeft size={20} />
              <span className="text-sm font-bold uppercase tracking-widest">Voltar para o site</span>
           </Link>
           <div className="mb-8">
             <img src={LOGO_URL} alt="FPLP" className="h-24 w-auto mb-8" />
             <h1 className="text-5xl font-oswald font-bold uppercase leading-tight mb-4">
               Gestão inteligente para<br/>
               <span className="text-fplp-red">o esporte paraense.</span>
             </h1>
             <p className="text-lg opacity-60 font-light max-w-md">
               Acesse o portal do filiado para gerenciar inscrições, acompanhar a classificação funcional, visualizar rankings oficiais e manter sua documentação médica em dia.
             </p>
           </div>
        </div>

        <div className="relative z-10 flex gap-4">
           <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/5">
              <CheckCircle size={16} className="text-green-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Ambiente Seguro</span>
           </div>
           <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/5">
              <Lock size={16} className="text-green-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Criptografia LGPD</span>
           </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-16 relative">
        <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl shadow-2xl border border-gray-100 animate-in slide-in-from-right duration-500 relative">
           <div className="lg:hidden absolute top-4 left-4">
              <Link to="/" className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-100 text-gray-500 hover:text-fplp-red transition-all">
                <ArrowLeft size={16} />
                <span className="text-[10px] font-bold uppercase tracking-wider">Voltar</span>
              </Link>
           </div>

           <div className="text-center mb-8 md:mb-10">
              <div className="lg:hidden flex justify-center mb-6 pt-6">
                 <img src={LOGO_URL} alt="FPLP" className="h-14 w-auto" />
              </div>
              <h2 className="text-2xl md:text-3xl font-oswald font-bold uppercase text-gray-900 mb-2">Área do Filiado &amp; Atleta</h2>
              <p className="text-xs md:text-sm text-gray-500">Digite suas credenciais para acessar o Dashboard</p>
           </div>

           {(error || adminReason) && (
             <div className="mb-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700 font-medium">
               {error || 'Acesso administrativo requer login com perfil de administrador.'}
             </div>
           )}

           <form onSubmit={handleLogin} className="space-y-5 md:space-y-6">
              <div className="space-y-2">
                 <label className="text-xs font-bold uppercase text-gray-400 ml-1">E-mail</label>
                 <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                       <User size={18} className="text-gray-300 group-focus-within:text-fplp-blue transition-colors" />
                    </div>
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="Ex: atleta@email.com" 
                      className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-lg focus:ring-1 focus:ring-fplp-blue focus:border-fplp-blue block pl-11 p-3 outline-none transition-all"
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <div className="flex justify-between items-center ml-1">
                    <label className="text-xs font-bold uppercase text-gray-400">Senha</label>
                    <Link to="/esqueceu-senha" className="text-[10px] md:text-xs font-bold text-fplp-blue hover:text-fplp-red transition-colors">Esqueceu a senha?</Link>
                 </div>
                 <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                       <Lock size={18} className="text-gray-300 group-focus-within:text-fplp-blue transition-colors" />
                    </div>
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="••••••••" 
                      className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-lg focus:ring-1 focus:ring-fplp-blue focus:border-fplp-blue block pl-11 pr-11 p-3 outline-none transition-all"
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-300 hover:text-gray-500 cursor-pointer"
                    >
                       {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                 </div>
              </div>

              <button 
                type="submit" 
                disabled={isFormLoading || isGoogleLoading}
                className="w-full text-white bg-[#050511] hover:bg-black font-bold rounded-lg text-sm px-5 py-4 text-center uppercase tracking-widest transition-all shadow-md flex items-center justify-center group disabled:opacity-75 cursor-pointer active:scale-98"
              >
                {isFormLoading ? (
                  <div className="flex items-center space-x-2">
                    <Loader2 size={18} className="animate-spin text-fplp-red" />
                    <span>Autenticando na Plataforma...</span>
                  </div>
                ) : (
                  <>
                    Entrar na Plataforma <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
           </form>

           <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                 Ainda não tem conta? <Link to="/cadastro" className="text-fplp-blue font-bold hover:underline">Registre-se agora</Link>
              </p>
           </div>
           
           <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col gap-3">
              <button 
                type="button" 
                onClick={handleGoogleLogin}
                disabled={isGoogleLoading || isFormLoading}
                className="w-full flex items-center justify-center gap-3 bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 font-bold rounded-xl text-xs sm:text-sm px-5 py-3.5 hover:bg-gray-50 transition-all shadow-sm active:scale-98 disabled:opacity-75 cursor-pointer relative overflow-hidden"
              >
                 {isGoogleLoading ? (
                   <div className="flex items-center space-x-2 py-0.5">
                     <Loader2 size={18} className="animate-spin text-blue-600" />
                     <span className="text-gray-900 font-bold">Conectando Conta Google...</span>
                   </div>
                 ) : (
                   <>
                     <svg className="w-5 h-5 shrink-0" aria-hidden="true" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                     <span>Entrar com Google</span>
                   </>
                 )}
              </button>

              <button 
                id="admin-platform-access-button"
                type="button" 
                onClick={handleAdminAccess}
                disabled={isAdminLoading || isGoogleLoading || isFormLoading}
                className="w-full flex items-center justify-between gap-3 bg-gradient-to-r from-[#050511] via-fplp-blue to-[#002244] text-white hover:brightness-110 border border-blue-900/60 font-bold rounded-xl text-xs sm:text-sm px-4 sm:px-5 py-3.5 shadow-md active:scale-98 disabled:opacity-75 cursor-pointer relative overflow-hidden transition-all group"
              >
                 {isAdminLoading ? (
                   <div className="flex items-center justify-center space-x-2 py-0.5 w-full">
                     <Loader2 size={18} className="animate-spin" />
                     <span>Validando administrador...</span>
                   </div>
                 ) : (
                   <>
                     <span className="flex items-center gap-2">
                       <ShieldCheck size={18} />
                       Plataforma Administrativa
                     </span>
                     <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                   </>
                 )}
              </button>
              {isAdmin && (
                <p className="text-[10px] text-center text-green-700 font-bold uppercase tracking-wider">
                  Sessão admin ativa — use o botão acima ou acesse /#/admin
                </p>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
