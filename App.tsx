import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Federation from './pages/Federation';
import Modalities from './pages/Modalities';
import Competitions from './pages/Competitions';
import ParaSports from './pages/ParaSports';
import Contact from './pages/Contact';
import Affiliation from './pages/Affiliation';
import NewsListing from './pages/NewsListing';
import { NewsDetail } from './pages/NewsDetail';
import Gallery from './pages/Gallery';
import Legal from './pages/Legal';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import ForgotPassword from './pages/ForgotPassword';
import UpdatePassword from './pages/UpdatePassword';
import Register from './pages/Register';
import { AthleteDashboard } from './pages/dashboard/AthleteDashboard';
import { AdminPlatform } from './pages/admin/AdminPlatform';
import { AdminDataProvider } from './context/AdminDataContext';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LegacyHashRedirect } from './components/LegacyHashRedirect';

const PageMetaSync = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const routeMetaMap: Record<string, { title: string; desc: string }> = {
      '/': {
        title: 'FPLP - Federação Paraense de Lutas e Paradesportos',
        desc: 'Portal oficial da FPLP. Acompanhe o calendário, rankings, notícias e filie-se à federação que une força, disciplina e inclusão esportiva no Pará.',
      },
      '/admin': {
        title: 'Plataforma Administrativa FPLP | Gestão do Site & Paratletas',
        desc: 'Painel administrativo integrado para gestão do site institucional, modalidades, competições, notícias, galeria, contatos e cadastro de paratletas.',
      },
      '/admin/login': {
        title: 'Login Administrativo | FPLP',
        desc: 'Acesso restrito à plataforma administrativa da Federação Paraense de Lutas e Paradesportos.',
      },
      '/redefinir-senha': {
        title: 'Definir nova senha | FPLP',
        desc: 'Defina ou redefina sua senha de acesso à plataforma FPLP.',
      },
      '/dashboard': {
        title: 'Área do Paratleta | Painel Oficial FPLP',
        desc: 'Painel oficial de gestão esportiva, classificação funcional, rankings e documentação do Paratleta da Federação Paraense de Lutas e Paradesportos.',
      },
      '/area-paratleta': {
        title: 'Área do Paratleta | FPLP Pará',
        desc: 'Portal de serviços e acompanhamento de paratletas da Federação Paraense de Lutas e Paradesportos.',
      },
      '/federacao': {
        title: 'A Federação | FPLP - Federação Paraense de Lutas e Paradesportos',
        desc: 'Conheça a história, diretoria, missão, visão e compromisso da Federação Paraense de Lutas e Paradesportos.',
      },
      '/modalidades': {
        title: 'Modalidades Oficiais | FPLP - Karatê, Judô, Jiu-Jitsu, Boxe e Wrestling',
        desc: 'Explore todas as modalidades oficiais filiadas à FPLP: Karatê, Judô, Jiu-Jitsu, Boxe Olímpico e Wrestling no Estado do Pará.',
      },
      '/competicoes': {
        title: 'Calendário de Competições & Rankings Oficiais | FPLP',
        desc: 'Consulte o calendário oficial de eventos, resultados, pontuações e rankings estaduais das modalidades de luta da FPLP.',
      },
      '/paradesporto': {
        title: 'Paradesporto Inclusivo | FPLP Pará',
        desc: 'Desenvolvimento e inclusão social através do esporte paralímpico: parajudô, parakarate e modalidades adaptadas no Pará.',
      },
      '/filiacao': {
        title: 'Filiação Oficial & Licenciamento | FPLP',
        desc: 'Filie seu clube, academia ou atleta à Federação Paraense de Lutas e Paradesportos e participe do circuito oficial.',
      },
      '/noticias': {
        title: 'Central de Notícias | FPLP',
        desc: 'Fique por dentro das últimas notícias, coberturas de torneios, destaques de atletas e comunicados oficiais da FPLP.',
      },
      '/galeria': {
        title: 'Galeria de Mídia & Fotos | FPLP',
        desc: 'Registros fotográficos e coberturas visuais dos grandes eventos e campeonatos de lutas no Pará.',
      },
      '/contato': {
        title: 'Contato Oficial | FPLP',
        desc: 'Entre em contato com a diretoria, ouvidoria e setores administrativos da FPLP.',
      },
      '/login': {
        title: 'Área do Atleta | Login FPLP',
        desc: 'Acesso restrito ao portal do atleta e filiado da FPLP.',
      },
      '/cadastro': {
        title: 'Cadastre-se na FPLP | Portal do Atleta',
        desc: 'Crie seu cadastro na Federação Paraense de Lutas e Paradesportos e tenha acesso ao portal oficial.',
      },
      '/esqueceu-senha': {
        title: 'Recuperar Senha | FPLP',
        desc: 'Recuperação de acesso ao portal do atleta e filiado da FPLP.',
      },
      '/privacidade': {
        title: 'Política de Privacidade | FPLP',
        desc: 'Informações sobre a política de privacidade e proteção de dados da FPLP.',
      },
      '/lgpd': {
        title: 'LGPD & Proteção de Dados | FPLP',
        desc: 'Diretrizes de conformidade com a Lei Geral de Proteção de Dados (LGPD) da FPLP.',
      },
      '/termos': {
        title: 'Termos de Uso | FPLP',
        desc: 'Termos e condições de uso do portal e serviços da Federação Paraense de Lutas e Paradesportos.',
      },
    };

    const currentMeta = routeMetaMap[pathname] || routeMetaMap['/'];
    document.title = currentMeta.title;

    const updateMeta = (selector: string, content: string) => {
      const element = document.querySelector(selector);
      if (element) element.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', currentMeta.desc);
    updateMeta('meta[name="title"]', currentMeta.title);
    updateMeta('meta[property="og:title"]', currentMeta.title);
    updateMeta('meta[property="og:description"]', currentMeta.desc);
    updateMeta('meta[property="og:url"]', window.location.href);
    updateMeta('meta[name="twitter:title"]', currentMeta.title);
    updateMeta('meta[name="twitter:description"]', currentMeta.desc);
    updateMeta('meta[name="twitter:url"]', window.location.href);
    updateMeta('meta[itemprop="name"]', currentMeta.title);
    updateMeta('meta[itemprop="description"]', currentMeta.desc);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AdminDataProvider>
        <Router>
          <LegacyHashRedirect />
          <PageMetaSync />
          <Routes>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminPlatform />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminPlatform />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/esqueceu-senha" element={<ForgotPassword />} />
            <Route path="/redefinir-senha" element={<UpdatePassword />} />
            <Route path="/cadastro" element={<Register />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute requireAthlete>
                  <AthleteDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/area-paratleta"
              element={
                <ProtectedRoute requireAthlete>
                  <AthleteDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/area-atleta"
              element={
                <ProtectedRoute requireAthlete>
                  <AthleteDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/federacao" element={<Federation />} />
                    <Route path="/modalidades" element={<Modalities />} />
                    <Route path="/competicoes" element={<Competitions />} />
                    <Route path="/paradesporto" element={<ParaSports />} />
                    <Route path="/filiacao" element={<Affiliation />} />
                    <Route path="/noticias" element={<NewsListing />} />
                    <Route path="/noticias/:id" element={<NewsDetail />} />
                    <Route path="/galeria" element={<Gallery />} />
                    <Route path="/contato" element={<Contact />} />
                    <Route path="/privacidade" element={<Legal type="privacy" />} />
                    <Route path="/lgpd" element={<Legal type="lgpd" />} />
                    <Route path="/termos" element={<Legal type="terms" />} />
                    <Route path="*" element={<Home />} />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </Router>
      </AdminDataProvider>
    </AuthProvider>
  );
};

export default App;
