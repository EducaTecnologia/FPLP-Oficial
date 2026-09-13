import React, { useState } from 'react';
import { useAdminData, AthleteRecord } from '../../context/AdminDataContext';
import { 
  Users, 
  Search, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  X, 
  Download, 
  Phone, 
  Mail, 
  MapPin, 
  FileText, 
  Accessibility, 
  CreditCard,
  HeartPulse,
  Award
} from 'lucide-react';

interface AddressFields {
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
}

const getAddressFields = (ath: any): AddressFields => {
  if (ath && typeof ath.address === 'object' && ath.address !== null) {
    return {
      cep: ath.address.cep || ath.cep || '66060-281',
      street: ath.address.street || ath.address.logradouro || 'Av. Magalhães Barata',
      number: ath.address.number || ath.addressNumber || '1234',
      complement: ath.address.complement || ath.complement || '',
      neighborhood: ath.address.neighborhood || ath.neighborhood || 'Nazaré',
      city: ath.address.city || ath.city || 'Belém',
      state: ath.address.state || ath.state || 'PA'
    };
  }
  return {
    cep: ath?.cep || '66060-281',
    street: typeof ath?.address === 'string' && ath.address ? ath.address : 'Av. Magalhães Barata',
    number: ath?.addressNumber || '1234',
    complement: ath?.complement || '',
    neighborhood: ath?.neighborhood || 'Nazaré',
    city: ath?.city || 'Belém',
    state: ath?.state || 'PA'
  };
};

const getAthleteName = (ath: any): string => ath?.name || 'Atleta';
const getAthleteRegNum = (ath: any): string => ath?.registrationNumber || ath?.federationCode || 'FPLP-2026';
const getAthleteModality = (ath: any): string => ath?.modality || ath?.modalities?.[0]?.name || 'Geral';
const getAthleteBelt = (ath: any): string => ath?.belt || ath?.modalities?.[0]?.beltOrGrade || 'Faixa Branca';
const getAthleteClub = (ath: any): string => ath?.club || ath?.modalities?.[0]?.academy || 'FPLP Belém';
const getAthleteCoach = (ath: any): string => ath?.coach || ath?.modalities?.[0]?.coach || 'Comissão Técnica';
const getAthleteClassification = (ath: any): string => 
  ath?.functionalClassification || ath?.modalities?.[0]?.functionalClass || (ath?.modalities?.some((m: any) => m?.isPara) ? 'F32 (Paratleta)' : 'Convencional');
const getAthleteStatus = (ath: any): 'active' | 'pending' | 'suspended' => 
  ath?.status || (ath?.affiliationStatus as any) || 'active';
const getAthleteAvatar = (ath: any): string => 
  ath?.avatar || ath?.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400';
const getAthleteCpf = (ath: any): string => ath?.cpf || '000.000.000-00';
const getAthleteExpiry = (ath: any): string => ath?.medicalCertificateExpiry || ath?.documents?.[0]?.expiryDate || '2026-12-31';
const getAthleteBlood = (ath: any): string => ath?.bloodType || ath?.emergencyInfo?.bloodType || 'O+';
const getAthleteEmergencyName = (ath: any): string => ath?.emergencyContactName || ath?.emergencyInfo?.emergencyContactName || 'Contato de Emergência';
const getAthleteEmergencyPhone = (ath: any): string => ath?.emergencyContactPhone || ath?.emergencyInfo?.emergencyContactPhone || '(91) 99999-9999';
const getAthleteEmergencyRelation = (ath: any): string => ath?.emergencyContactRelation || ath?.emergencyInfo?.emergencyContactRelation || 'Familiar';

interface AdminAthletesProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminAthletes: React.FC<AdminAthletesProps> = ({ onShowToast }) => {
  const { athletes, addAthlete, updateAthlete, deleteAthlete, modalities } = useAdminData();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterModality, setFilterModality] = useState('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'pending' | 'suspended'>('all');

  // Modal View Dossier
  const [viewAthlete, setViewAthlete] = useState<AthleteRecord | null>(null);

  // Modal Edit / Add
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentAthleteId, setCurrentAthleteId] = useState<string | null>(null);

  // Athlete Form State
  const [athleteForm, setAthleteForm] = useState({
    name: '',
    registrationNumber: '',
    modality: 'Karatê',
    belt: 'Faixa Preta 1º Dan',
    club: 'Associação Paraense de Lutas',
    coach: 'Mestre Silva',
    functionalClassification: 'F32 (Paratleta)',
    status: 'active' as 'active' | 'pending' | 'suspended',
    email: '',
    phone: '',
    cpf: '',
    birthDate: '',
    gender: 'Masculino',
    bloodType: 'O+',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',
    address: {
      cep: '66000-000',
      street: 'Av. Nazaré',
      number: '100',
      complement: '',
      neighborhood: 'Nazaré',
      city: 'Belém',
      state: 'PA'
    },
    medicalCertificateExpiry: '2026-12-31'
  });

  // Filter athletes
  const filteredAthletes = athletes.filter(a => {
    const name = getAthleteName(a).toLowerCase();
    const regNum = getAthleteRegNum(a).toLowerCase();
    const cpf = getAthleteCpf(a);
    const club = getAthleteClub(a).toLowerCase();
    const term = (searchTerm || '').toLowerCase();

    const matchesSearch = name.includes(term) ||
                          regNum.includes(term) ||
                          cpf.includes(term) ||
                          club.includes(term);
    const athModality = getAthleteModality(a);
    const matchesModality = filterModality === 'all' || athModality === filterModality;
    const athStatus = getAthleteStatus(a);
    const matchesStatus = filterStatus === 'all' || athStatus === filterStatus;
    return matchesSearch && matchesModality && matchesStatus;
  });

  // Open Form
  const handleOpenForm = (ath?: AthleteRecord) => {
    if (ath) {
      setIsEditing(true);
      setCurrentAthleteId(ath.id);
      setAthleteForm({
        name: getAthleteName(ath),
        registrationNumber: getAthleteRegNum(ath),
        modality: getAthleteModality(ath),
        belt: getAthleteBelt(ath),
        club: getAthleteClub(ath),
        coach: getAthleteCoach(ath),
        functionalClassification: getAthleteClassification(ath),
        status: getAthleteStatus(ath),
        email: ath.email || '',
        phone: ath.phone || '',
        cpf: getAthleteCpf(ath),
        birthDate: ath.birthDate || '1995-05-15',
        gender: ath.gender || 'Masculino',
        bloodType: getAthleteBlood(ath),
        avatar: getAthleteAvatar(ath),
        emergencyContactName: getAthleteEmergencyName(ath),
        emergencyContactPhone: getAthleteEmergencyPhone(ath),
        emergencyContactRelation: getAthleteEmergencyRelation(ath),
        address: getAddressFields(ath),
        medicalCertificateExpiry: getAthleteExpiry(ath)
      });
    } else {
      setIsEditing(false);
      setCurrentAthleteId(null);
      const nextReg = `FPLP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setAthleteForm({
        name: '',
        registrationNumber: nextReg,
        modality: modalities[0]?.name || 'Karatê',
        belt: 'Faixa Branca',
        club: 'Dojo Belém Pará',
        coach: 'Técnico Oficial',
        functionalClassification: 'F32 (Paradesporto)',
        status: 'active',
        email: '',
        phone: '(91) 98888-0000',
        cpf: '000.000.000-00',
        birthDate: '1995-05-15',
        gender: 'Masculino',
        bloodType: 'O+',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
        emergencyContactName: 'Familiar Responsável',
        emergencyContactPhone: '(91) 98111-2222',
        emergencyContactRelation: 'Cônjuge / Mãe',
        address: {
          cep: '66000-000',
          street: 'Av. Presidente Vargas',
          number: '500',
          complement: 'Apto 101',
          neighborhood: 'Campina',
          city: 'Belém',
          state: 'PA'
        },
        medicalCertificateExpiry: '2026-12-31'
      });
    }
    setEditModalOpen(true);
  };

  // CEP Auto-Fill in Admin
  const handleCepLookup = async (cepValue: string) => {
    const cleanCep = cepValue.replace(/\D/g, '');
    setAthleteForm(prev => ({
      ...prev,
      address: { ...prev.address, cep: cepValue }
    }));

    if (cleanCep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          setAthleteForm(prev => ({
            ...prev,
            address: {
              ...prev.address,
              street: data.logradouro || prev.address.street,
              neighborhood: data.bairro || prev.address.neighborhood,
              city: data.localidade || prev.address.city,
              state: data.uf || prev.address.state,
            }
          }));
          onShowToast('info', 'CEP Encontrado', `${data.logradouro}, ${data.localidade}-${data.uf}`);
        }
      } catch (err) {
        console.error('Error fetching CEP:', err);
      }
    }
  };

  // Save Athlete
  const handleSaveAthlete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!athleteForm.name || !athleteForm.cpf) {
      onShowToast('error', 'Campos Obrigatórios', 'Nome e CPF são mandatórios.');
      return;
    }

    if (isEditing && currentAthleteId) {
      updateAthlete(currentAthleteId, athleteForm);
      onShowToast('success', 'Atleta Atualizado', `Ficha de ${athleteForm.name} atualizada com sucesso.`);
    } else {
      addAthlete(athleteForm);
      onShowToast('success', 'Paratleta Cadastrado', `${athleteForm.name} inserido no sistema com registro ${athleteForm.registrationNumber}.`);
    }
    setEditModalOpen(false);
  };

  // Delete Athlete
  const handleDeleteAthlete = (id: string, name: string) => {
    if (confirm(`Atenção: Deseja realmente remover o paratleta ${name}? Esta ação não pode ser desfeita.`)) {
      deleteAthlete(id);
      onShowToast('warning', 'Atleta Excluído', `${name} foi removido da base da FPLP.`);
      if (viewAthlete?.id === id) setViewAthlete(null);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['Registro', 'Nome', 'CPF', 'Modalidade', 'Graduação', 'Clube', 'Classificação', 'Status', 'Telefone'];
    const rows = filteredAthletes.map(a => [
      getAthleteRegNum(a),
      `"${getAthleteName(a)}"`,
      getAthleteCpf(a),
      getAthleteModality(a),
      getAthleteBelt(a),
      `"${getAthleteClub(a)}"`,
      getAthleteClassification(a),
      getAthleteStatus(a),
      a.phone || ''
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `paratletas_fplp_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('success', 'Exportação Concluída', 'O relatório de atletas foi gerado em formato CSV.');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header and KPI summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-oswald font-bold uppercase text-gray-900 flex items-center gap-2">
            <Users className="text-fplp-blue" size={24} />
            Gestão Integral de Paratletas & Dados Esportivos
          </h2>
          <p className="text-xs text-gray-500">
            Controle total sobre filiações, laudos médicos, carteirinhas funcionais e endereços dos atletas do Pará.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3.5 py-2 rounded-xl text-xs font-bold uppercase transition-colors"
          >
            <Download size={14} /> Exportar CSV
          </button>
          <button
            onClick={() => handleOpenForm()}
            className="flex items-center gap-2 bg-fplp-blue text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-fplp-blue-600 transition-all shadow-md active:scale-95"
          >
            <Plus size={16} /> Cadastrar Paratleta
          </button>
        </div>
      </div>

      {/* Quick KPI stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-fplp-blue flex items-center justify-center font-bold">
            <Users size={20} />
          </div>
          <div>
            <div className="text-2xl font-oswald font-bold text-gray-900">{athletes.length}</div>
            <div className="text-[11px] text-gray-400 font-bold uppercase">Total Inscritos</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="text-2xl font-oswald font-bold text-emerald-600">
              {athletes.filter(a => getAthleteStatus(a) === 'active').length}
            </div>
            <div className="text-[11px] text-gray-400 font-bold uppercase">Ativos / Homologados</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Clock size={20} />
          </div>
          <div>
            <div className="text-2xl font-oswald font-bold text-amber-600">
              {athletes.filter(a => getAthleteStatus(a) === 'pending').length}
            </div>
            <div className="text-[11px] text-gray-400 font-bold uppercase">Pendentes de Laudo</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 text-fplp-red flex items-center justify-center font-bold">
            <Accessibility size={20} />
          </div>
          <div>
            <div className="text-2xl font-oswald font-bold text-fplp-red">
              {athletes.filter(a => {
                const fc = getAthleteClassification(a).toLowerCase();
                return fc.includes('paratleta') || fc.includes('f') || Boolean(a.modalities?.some((m: any) => m?.isPara));
              }).length}
            </div>
            <div className="text-[11px] text-gray-400 font-bold uppercase">Paradesportistas</div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome, registro, CPF ou clube..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-fplp-blue"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Modality Filter */}
          <select
            value={filterModality}
            onChange={(e) => setFilterModality(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-700 focus:outline-none focus:border-fplp-blue"
          >
            <option value="all">Todas Modalidades</option>
            {modalities.map(m => (
              <option key={m.id} value={m.name}>{m.name}</option>
            ))}
          </select>

          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-colors ${
                filterStatus === 'all' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-colors ${
                filterStatus === 'active' ? 'bg-emerald-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Ativos
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-colors ${
                filterStatus === 'pending' ? 'bg-amber-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Pendentes
            </button>
          </div>
        </div>
      </div>

      {/* Athletes Data Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-4">Atleta / Registro</th>
                <th className="py-3.5 px-4">Modalidade & Graduação</th>
                <th className="py-3.5 px-4">Clube & Treinador</th>
                <th className="py-3.5 px-4">Classificação Funcional</th>
                <th className="py-3.5 px-4">Laudo Médico</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAthletes.map((ath) => (
                <tr key={ath.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={getAthleteAvatar(ath)} 
                        alt={getAthleteName(ath)} 
                        className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0" 
                      />
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{getAthleteName(ath)}</div>
                        <div className="font-mono text-[10px] text-fplp-blue font-bold">{getAthleteRegNum(ath)}</div>
                        <div className="text-[10px] text-gray-400">CPF: {getAthleteCpf(ath)}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-bold text-gray-800 block">{getAthleteModality(ath)}</span>
                    <span className="text-[11px] text-fplp-red font-semibold">{getAthleteBelt(ath)}</span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-gray-700 block truncate max-w-[150px]">{getAthleteClub(ath)}</span>
                    <span className="text-[11px] text-gray-400">Técnico: {getAthleteCoach(ath)}</span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="bg-blue-50 text-fplp-blue px-2 py-0.5 rounded font-bold uppercase text-[10px] inline-flex items-center gap-1">
                      <Accessibility size={12} /> {getAthleteClassification(ath)}
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1 text-gray-600 font-mono text-[11px]">
                      <HeartPulse size={14} className="text-emerald-500" />
                      <span>{getAthleteExpiry(ath)}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      getAthleteStatus(ath) === 'active' ? 'bg-emerald-100 text-emerald-800' :
                      getAthleteStatus(ath) === 'pending' ? 'bg-amber-100 text-amber-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {getAthleteStatus(ath) === 'active' ? 'Ativo' : getAthleteStatus(ath) === 'pending' ? 'Pendente' : 'Suspenso'}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setViewAthlete(ath)}
                        className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                        title="Dossiê Completo"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        onClick={() => handleOpenForm(ath)}
                        className="p-1.5 bg-blue-50 hover:bg-blue-100 text-fplp-blue rounded-lg transition-colors"
                        title="Editar Atleta"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteAthlete(ath.id, getAthleteName(ath))}
                        className="p-1.5 bg-red-50 hover:bg-red-100 text-fplp-red rounded-lg transition-colors"
                        title="Excluir Atleta"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAthletes.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <Users size={36} className="mx-auto mb-2 opacity-50" />
            <p className="text-xs font-bold uppercase tracking-wider">Nenhum atleta encontrado.</p>
          </div>
        )}
      </div>

      {/* MODAL: ATHLETE DOSSIER / VIEW */}
      {viewAthlete && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            <div className="p-5 bg-fplp-blue text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={getAthleteAvatar(viewAthlete)} 
                  alt={getAthleteName(viewAthlete)} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white" 
                />
                <div>
                  <h3 className="font-oswald font-bold uppercase text-lg leading-tight">{getAthleteName(viewAthlete)}</h3>
                  <p className="text-xs text-blue-200 font-mono">Registro FPLP: {getAthleteRegNum(viewAthlete)}</p>
                </div>
              </div>
              <button onClick={() => setViewAthlete(null)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-xs">
              {/* Status and Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-500 uppercase">Status Federativo:</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    getAthleteStatus(viewAthlete) === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {getAthleteStatus(viewAthlete) === 'active' ? 'Ativo & Regularizado' : 'Aguardando Análise'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-500 uppercase">Classificação Funcional:</span>
                  <span className="bg-blue-100 text-fplp-blue px-2.5 py-0.5 rounded font-bold uppercase text-[10px]">
                    {getAthleteClassification(viewAthlete)}
                  </span>
                </div>
              </div>

              {/* Personal Data */}
              <div>
                <h4 className="font-oswald font-bold uppercase text-gray-900 text-sm mb-3 flex items-center gap-1.5 border-b border-gray-100 pb-1">
                  <CreditCard size={16} className="text-fplp-red" />
                  Dados Pessoais & Documentação
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <span className="text-gray-400 font-bold uppercase text-[10px]">CPF</span>
                    <p className="font-semibold text-gray-800 mt-0.5">{getAthleteCpf(viewAthlete)}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Nascimento</span>
                    <p className="font-semibold text-gray-800 mt-0.5">{viewAthlete.birthDate || '14/08/1996'}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Gênero</span>
                    <p className="font-semibold text-gray-800 mt-0.5">{viewAthlete.gender || 'Masculino'}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Tipo Sanguíneo</span>
                    <p className="font-bold text-fplp-red mt-0.5">{getAthleteBlood(viewAthlete)}</p>
                  </div>
                </div>
              </div>

              {/* Sports & Modality Data */}
              <div>
                <h4 className="font-oswald font-bold uppercase text-gray-900 text-sm mb-3 flex items-center gap-1.5 border-b border-gray-100 pb-1">
                  <Award size={16} className="text-amber-600" />
                  Dados Esportivos & Filiação
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Modalidade</span>
                    <p className="font-bold text-fplp-blue mt-0.5">{getAthleteModality(viewAthlete)}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Graduação / Faixa</span>
                    <p className="font-semibold text-gray-800 mt-0.5">{getAthleteBelt(viewAthlete)}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Clube / Academia</span>
                    <p className="font-semibold text-gray-800 mt-0.5">{getAthleteClub(viewAthlete)}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Técnico Responsável</span>
                    <p className="font-semibold text-gray-800 mt-0.5">{getAthleteCoach(viewAthlete)}</p>
                  </div>
                </div>
              </div>

              {/* Address with CEP */}
              {(() => {
                const viewAddress = getAddressFields(viewAthlete);
                return (
                  <div>
                    <h4 className="font-oswald font-bold uppercase text-gray-900 text-sm mb-3 flex items-center gap-1.5 border-b border-gray-100 pb-1">
                      <MapPin size={16} className="text-fplp-blue" />
                      Endereço Residencial (com CEP Integrado)
                    </h4>
                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <span className="text-gray-400 font-bold uppercase text-[10px]">CEP</span>
                        <p className="font-bold font-mono text-gray-900">{viewAddress.cep}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-gray-400 font-bold uppercase text-[10px]">Logradouro / Nº</span>
                        <p className="font-semibold text-gray-800">
                          {viewAddress.street}, {viewAddress.number} {viewAddress.complement && `(${viewAddress.complement})`}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-400 font-bold uppercase text-[10px]">Bairro</span>
                        <p className="font-semibold text-gray-800">{viewAddress.neighborhood}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 font-bold uppercase text-[10px]">Município / UF</span>
                        <p className="font-semibold text-gray-800">{viewAddress.city} - {viewAddress.state}</p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Medical & Emergency */}
              <div>
                <h4 className="font-oswald font-bold uppercase text-gray-900 text-sm mb-3 flex items-center gap-1.5 border-b border-gray-100 pb-1">
                  <HeartPulse size={16} className="text-emerald-600" />
                  Saúde & Contato de Emergência
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100">
                    <span className="text-emerald-800 font-bold uppercase text-[10px]">Laudo Médico Paradesportivo</span>
                    <p className="font-semibold text-gray-800 mt-1">Validade Homologada: {getAthleteExpiry(viewAthlete)}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">Status: Em conformidade com o Comitê Paralímpico</p>
                  </div>
                  <div className="p-3 bg-red-50/60 rounded-xl border border-red-100">
                    <span className="text-fplp-red font-bold uppercase text-[10px]">Contato de Emergência</span>
                    <p className="font-bold text-gray-900 mt-1">{getAthleteEmergencyName(viewAthlete)} ({getAthleteEmergencyRelation(viewAthlete)})</p>
                    <p className="font-semibold text-gray-700 mt-0.5 flex items-center gap-1">
                      <Phone size={12} /> {getAthleteEmergencyPhone(viewAthlete)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                onClick={() => {
                  setViewAthlete(null);
                  handleOpenForm(viewAthlete);
                }}
                className="px-4 py-2 bg-blue-50 text-fplp-blue hover:bg-blue-100 rounded-xl font-bold uppercase text-xs transition-colors"
              >
                Editar Ficha
              </button>
              <button
                onClick={() => setViewAthlete(null)}
                className="px-5 py-2 bg-gray-900 text-white rounded-xl font-bold uppercase text-xs hover:bg-black transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT ATHLETE */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col">
            <div className="p-5 bg-fplp-blue text-white flex items-center justify-between">
              <div>
                <h3 className="font-oswald font-bold uppercase text-lg">
                  {isEditing ? `Editar Atleta: ${athleteForm.name}` : 'Cadastrar Novo Paratleta'}
                </h3>
                <p className="text-xs text-blue-200">Preencha todos os dados da Área do Paratleta</p>
              </div>
              <button onClick={() => setEditModalOpen(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAthlete} className="p-6 overflow-y-auto space-y-6 text-xs">
              {/* Section 1: Identification */}
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700 mb-3 border-b border-gray-100 pb-1">
                  1. Identificação Oficial & Filiação
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-bold uppercase text-gray-600 mb-1">Nome Completo</label>
                    <input
                      type="text"
                      value={athleteForm.name}
                      onChange={(e) => setAthleteForm({ ...athleteForm, name: e.target.value })}
                      placeholder="Ex: Carlos Eduardo de Oliveira"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Nº Registro FPLP</label>
                    <input
                      type="text"
                      value={athleteForm.registrationNumber}
                      onChange={(e) => setAthleteForm({ ...athleteForm, registrationNumber: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-fplp-blue"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3">
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">CPF</label>
                    <input
                      type="text"
                      value={athleteForm.cpf}
                      onChange={(e) => setAthleteForm({ ...athleteForm, cpf: e.target.value })}
                      placeholder="000.000.000-00"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Data Nascimento</label>
                    <input
                      type="date"
                      value={athleteForm.birthDate}
                      onChange={(e) => setAthleteForm({ ...athleteForm, birthDate: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Gênero</label>
                    <select
                      value={athleteForm.gender}
                      onChange={(e) => setAthleteForm({ ...athleteForm, gender: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    >
                      <option value="Masculino">Masculino</option>
                      <option value="Feminino">Feminino</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Tipo Sanguíneo</label>
                    <select
                      value={athleteForm.bloodType}
                      onChange={(e) => setAthleteForm({ ...athleteForm, bloodType: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    >
                      <option value="O+">O+</option>
                      <option value="A+">A+</option>
                      <option value="B+">B+</option>
                      <option value="AB+">AB+</option>
                      <option value="O-">O-</option>
                      <option value="A-">A-</option>
                      <option value="B-">B-</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Sports & Classification */}
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700 mb-3 border-b border-gray-100 pb-1">
                  2. Modalidade & Classificação Funcional
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Modalidade</label>
                    <select
                      value={athleteForm.modality}
                      onChange={(e) => setAthleteForm({ ...athleteForm, modality: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                    >
                      {modalities.map(m => (
                        <option key={m.id} value={m.name}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Graduação / Faixa</label>
                    <input
                      type="text"
                      value={athleteForm.belt}
                      onChange={(e) => setAthleteForm({ ...athleteForm, belt: e.target.value })}
                      placeholder="Ex: Faixa Roxa"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Classificação Funcional</label>
                    <input
                      type="text"
                      value={athleteForm.functionalClassification}
                      onChange={(e) => setAthleteForm({ ...athleteForm, functionalClassification: e.target.value })}
                      placeholder="Ex: F32 (Paratleta) ou T11"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Clube / Academia</label>
                    <input
                      type="text"
                      value={athleteForm.club}
                      onChange={(e) => setAthleteForm({ ...athleteForm, club: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Técnico Responsável</label>
                    <input
                      type="text"
                      value={athleteForm.coach}
                      onChange={(e) => setAthleteForm({ ...athleteForm, coach: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Status Federativo</label>
                    <select
                      value={athleteForm.status}
                      onChange={(e) => setAthleteForm({ ...athleteForm, status: e.target.value as any })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    >
                      <option value="active">Ativo / Regular</option>
                      <option value="pending">Pendente (Laudo em análise)</option>
                      <option value="suspended">Suspenso</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Residential Address with CEP Auto-fill */}
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700 mb-3 border-b border-gray-100 pb-1">
                  3. Endereço Residencial (com Consulta Automática de CEP)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">CEP</label>
                    <input
                      type="text"
                      value={athleteForm.address.cep}
                      onChange={(e) => handleCepLookup(e.target.value)}
                      placeholder="66000-000"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm font-mono focus:outline-none focus:border-fplp-blue"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-bold uppercase text-gray-600 mb-1">Endereço / Logradouro</label>
                    <input
                      type="text"
                      value={athleteForm.address.street}
                      onChange={(e) => setAthleteForm({
                        ...athleteForm,
                        address: { ...athleteForm.address, street: e.target.value }
                      })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Número</label>
                    <input
                      type="text"
                      value={athleteForm.address.number}
                      onChange={(e) => setAthleteForm({
                        ...athleteForm,
                        address: { ...athleteForm.address, number: e.target.value }
                      })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Bairro</label>
                    <input
                      type="text"
                      value={athleteForm.address.neighborhood}
                      onChange={(e) => setAthleteForm({
                        ...athleteForm,
                        address: { ...athleteForm.address, neighborhood: e.target.value }
                      })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Município</label>
                    <input
                      type="text"
                      value={athleteForm.address.city}
                      onChange={(e) => setAthleteForm({
                        ...athleteForm,
                        address: { ...athleteForm.address, city: e.target.value }
                      })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Estado (UF)</label>
                    <input
                      type="text"
                      value={athleteForm.address.state}
                      onChange={(e) => setAthleteForm({
                        ...athleteForm,
                        address: { ...athleteForm.address, state: e.target.value }
                      })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Emergency Contacts & Medical */}
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700 mb-3 border-b border-gray-100 pb-1">
                  4. Contatos & Laudo Médico
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Contato de Emergência</label>
                    <input
                      type="text"
                      value={athleteForm.emergencyContactName}
                      onChange={(e) => setAthleteForm({ ...athleteForm, emergencyContactName: e.target.value })}
                      placeholder="Nome do parente"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Telefone de Emergência</label>
                    <input
                      type="text"
                      value={athleteForm.emergencyContactPhone}
                      onChange={(e) => setAthleteForm({ ...athleteForm, emergencyContactPhone: e.target.value })}
                      placeholder="(91) 9...."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-gray-600 mb-1">Validade Laudo Médico</label>
                    <input
                      type="date"
                      value={athleteForm.medicalCertificateExpiry}
                      onChange={(e) => setAthleteForm({ ...athleteForm, medicalCertificateExpiry: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-fplp-blue text-white rounded-xl font-bold uppercase tracking-wider hover:bg-fplp-blue-600 shadow-md active:scale-95"
                >
                  Salvar Ficha do Atleta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
