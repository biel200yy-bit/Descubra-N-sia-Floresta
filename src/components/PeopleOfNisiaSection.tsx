import React, { useState, useRef } from 'react';
import {
  Search,
  MapPin,
  Phone,
  ArrowRight,
  CheckCircle2,
  Clock,
  Upload,
  X,
  Share2,
  HeartHandshake,
  CalendarClock,
  ShieldCheck,
  ExternalLink,
  AlertCircle,
  Trash2,
} from 'lucide-react';
import {
  WORKER_CATEGORIES,
  WORKER_PROFILES,
  LOCAL_INITIATIVES,
  NISIA_COMMUNITIES,
  ACTIVITY_TYPES,
  WorkerCategory,
  WorkerProfile,
  WorkSubmission,
} from '../data/people';
import { WorkerProfileModal } from './WorkerProfileModal';

const STORAGE_KEY = 'nisia_gente_que_faz_submissions';

const LaceDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-4 text-amber-800/35 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-stone-200" />
    <svg width="112" height="14" viewBox="0 0 112 14" fill="none">
      <path
        d="M2 7L9 1L16 7L9 13L2 7ZM20 7L27 1L34 7L27 13L20 7ZM38 7L45 1L52 7L45 13L38 7ZM56 7L63 1L70 7L63 13L56 7ZM74 7L81 1L88 7L81 13L74 7ZM92 7L99 1L106 7L99 13L92 7Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="18" cy="7" r="1.2" fill="currentColor" />
      <circle cx="36" cy="7" r="1.2" fill="currentColor" />
      <circle cx="54" cy="7" r="1.2" fill="currentColor" />
      <circle cx="72" cy="7" r="1.2" fill="currentColor" />
      <circle cx="90" cy="7" r="1.2" fill="currentColor" />
    </svg>
    <div className="h-px flex-1 bg-stone-200" />
  </div>
);

export const PeopleOfNisiaSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<WorkerCategory>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProfile, setActiveProfile] = useState<WorkerProfile | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Form states
  const formSectionRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullNameOrBusiness, setFullNameOrBusiness] = useState('');
  const [community, setCommunity] = useState(NISIA_COMMUNITIES[0]);
  const [customCommunity, setCustomCommunity] = useState('');
  const [activityType, setActivityType] = useState(ACTIVITY_TYPES[0]);
  const [description, setDescription] = useState('');
  const [phone, setPhone] = useState('');
  const [socialMedia, setSocialMedia] = useState('');
  const [photos, setPhotos] = useState<{ name: string; dataUrl: string }[]>([]);
  const [consentAuthorized, setConsentAuthorized] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<WorkSubmission | null>(null);

  const [pendingSubmissions, setPendingSubmissions] = useState<WorkSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (err) {
      console.error('Erro ao ler cadastros salvos localmente:', err);
    }
    return [];
  });

  const filteredProfiles = WORKER_PROFILES.filter((profile) => {
    const matchesCategory =
      selectedCategory === 'todas' || profile.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      profile.name.toLowerCase().includes(query) ||
      profile.community.toLowerCase().includes(query) ||
      profile.summary.toLowerCase().includes(query) ||
      profile.story.toLowerCase().includes(query) ||
      profile.productsOrServices.some((p) => p.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const scrollToFormWithActivity = (segmentLabel?: string) => {
    if (segmentLabel) {
      const matched = ACTIVITY_TYPES.find((item) =>
        item.toLowerCase().includes(segmentLabel.split(' ')[0].toLowerCase())
      );
      if (matched) {
        setActivityType(matched);
      }
    }
    setSubmittedReceipt(null);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const remainingSlots = Math.max(0, 3 - photos.length);
    const selectedFiles = Array.from(files).slice(0, remainingSlots);

    selectedFiles.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      if (file.size > 4 * 1024 * 1024) {
        setFormError('Cada fotografia deve ter no máximo 4 MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => {
            if (prev.length >= 3) return prev;
            return [...prev, { name: file.name, dataUrl: reader.result as string }];
          });
        }
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const resolvedCommunity =
      community === 'Outra comunidade de Nísia Floresta'
        ? customCommunity.trim()
        : community;

    if (!fullNameOrBusiness.trim()) {
      setFormError('Informe seu nome completo ou o nome do empreendimento.');
      return;
    }
    if (!resolvedCommunity) {
      setFormError('Informe a comunidade ou localidade em Nísia Floresta.');
      return;
    }
    if (!description.trim() || description.trim().length < 15) {
      setFormError(
        'Descreva seu trabalho, produtos ou serviços (mínimo de 15 caracteres).'
      );
      return;
    }
    if (!phone.trim()) {
      setFormError('Informe um telefone ou WhatsApp para contato e confirmação editorial.');
      return;
    }
    if (!consentAuthorized) {
      setFormError(
        'É necessário marcar a autorização para publicação das informações e fotografias após revisão.'
      );
      return;
    }

    const newSubmission: WorkSubmission = {
      id: `sub-${Date.now()}`,
      fullNameOrBusiness: fullNameOrBusiness.trim(),
      community: `${resolvedCommunity}, Nísia Floresta/RN`,
      activityType,
      description: description.trim(),
      phone: phone.trim(),
      socialMedia: socialMedia.trim() || 'Não informado',
      photos,
      consentAuthorized: true,
      submittedAt: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      status: 'em_revisao',
    };

    const updated = [newSubmission, ...pendingSubmissions];
    setPendingSubmissions(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error('Erro ao salvar solicitação no navegador:', err);
    }

    setSubmittedReceipt(newSubmission);
    setFullNameOrBusiness('');
    setCustomCommunity('');
    setDescription('');
    setPhone('');
    setSocialMedia('');
    setPhotos([]);
    setConsentAuthorized(false);
  };

  const handleDeleteLocalSubmission = (id: string) => {
    const updated = pendingSubmissions.filter((item) => item.id !== id);
    setPendingSubmissions(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section
      id="gente-que-faz"
      className="py-16 sm:py-20 bg-stone-50 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-teal-800 font-semibold mb-2">
              Identidade, Trabalho & Economia Comunitária
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 tracking-tight [text-wrap:balance]">
              Gente que Faz Nísia Floresta
            </h2>
            <p className="text-base sm:text-xl font-serif italic text-sky-900 mt-2">
              Histórias, talentos e trabalhos que movimentam nossa cidade.
            </p>
            <p className="text-sm sm:text-base text-stone-600 mt-3 leading-relaxed">
              Espaço dedicado a dar visibilidade às rendeiras, labirinteiras, artesãos, pescadores, marisqueiras, agricultores familiares e pequenos empreendedores de Nísia Floresta — com dados verificáveis, respeito à privacidade e divulgação gratuita mediante autorização.
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToFormWithActivity()}
            className="px-5 py-3 bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start lg:self-end cursor-pointer"
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Quero divulgar meu trabalho</span>
          </button>
        </div>

        <LaceDivider className="mb-10" />

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-lg border border-stone-200 mb-10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por atividade, comunidade (Alcaçuz, Campo de Santana, Barreta...) ou produto..."
                className="w-full pl-10 pr-9 py-2.5 bg-stone-50 border border-stone-200 rounded-md text-sm text-stone-900 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white transition-all"
                aria-label="Buscar trabalhadores e empreendedores locais"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-1 cursor-pointer"
                  aria-label="Limpar busca"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="text-xs text-stone-500 font-medium tabular-nums shrink-0">
              {filteredProfiles.length}{' '}
              {filteredProfiles.length === 1
                ? 'frente de trabalho em destaque'
                : 'frentes de trabalho em destaque'}
            </div>
          </div>

          {/* Interactive Category Tabs */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filtrar por segmento de trabalho"
          >
            {WORKER_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-sky-800 text-white font-semibold'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80 hover:text-stone-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Worker Profiles Grid */}
        {filteredProfiles.length === 0 ? (
          <div className="bg-white rounded-lg border border-stone-200 p-12 text-center max-w-lg mx-auto mb-16">
            <AlertCircle className="w-10 h-10 text-stone-400 mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">
              Nenhum registro encontrado para essa busca
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mb-5">
              Tente limpar os filtros ou buscar por termos como “renda”, “labirinto”, “pesca”, “barro” ou “alimentos”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('todas');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-sky-800 hover:bg-sky-900 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              Exibir todos os segmentos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
            {filteredProfiles.map((profile) => (
              <article
                key={profile.id}
                className="bg-white rounded-lg border border-stone-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div>
                  {/* Authentic Photo with Fallback */}
                  <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                    {!failedImages[profile.id] ? (
                      <img
                        src={profile.image}
                        alt={profile.imageAlt}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [profile.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-sky-50 text-stone-600 p-4 text-center">
                        <HeartHandshake className="w-8 h-8 text-sky-800 mb-2" />
                        <span className="font-serif font-bold text-sm text-stone-800">
                          {profile.name}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <span className="text-[11px] font-medium text-amber-200 tracking-wide uppercase">
                        {profile.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 space-y-3">
                    {/* Unboxed Metadata Line */}
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span className="truncate">{profile.community}</span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-sky-800 transition-colors leading-snug">
                      {profile.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-3">
                      {profile.summary}
                    </p>

                    {/* Products / Services Preview */}
                    <div className="pt-3 border-t border-stone-100 space-y-1.5 text-xs text-stone-700">
                      <div className="font-semibold text-stone-800">
                        Produtos e atuação:
                      </div>
                      <p className="text-stone-600 line-clamp-2 leading-relaxed">
                        {profile.productsOrServices.slice(0, 3).join(' · ')}
                      </p>
                    </div>

                    {/* Verified vs Pending Contact Indicator */}
                    <div className="pt-2 text-xs">
                      {profile.whatsappHref ? (
                        <div className="flex items-center justify-between gap-2 text-teal-800 font-medium">
                          <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            <span>WhatsApp: {profile.phoneDisplay}</span>
                          </span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 text-amber-800">
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>Contatos individuais pendentes de apuração</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-5 sm:px-6 py-3.5 bg-stone-50/70 border-t border-stone-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProfile(profile)}
                    className="text-xs font-semibold text-sky-800 hover:text-sky-950 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Ver história e detalhes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {profile.whatsappHref ? (
                    <a
                      href={profile.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-teal-800 hover:text-teal-950 inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToFormWithActivity(profile.categoryLabel)}
                      className="text-xs font-medium text-stone-600 hover:text-sky-800 underline cursor-pointer whitespace-nowrap"
                    >
                      Cadastrar perfil
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Local Initiatives Subsection */}
        <div className="mb-16">
          <div className="max-w-3xl mb-8">
            <div className="text-xs uppercase tracking-widest text-sky-800 font-semibold mb-1.5">
              Economia Solidária & Feiras Municipais
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Iniciativas Locais de Valorização
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
              Ações e feiras já divulgadas no município que exemplificam o fortalecimento do artesanato, da agricultura familiar, dos pescados e do empreendedorismo feminino. Apresentadas como referência cultural e econômica, com agendas atuais sujeitas à confirmação junto aos organizadores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOCAL_INITIATIVES.map((initiative) => (
              <div
                key={initiative.id}
                className="bg-white rounded-lg border border-stone-200 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs text-stone-500">
                    <MapPin className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                    <span>{initiative.location}</span>
                  </div>

                  <h4 className="font-serif text-lg font-bold text-stone-900 leading-snug">
                    {initiative.name}
                  </h4>

                  <div className="text-xs font-medium text-teal-800">
                    Foco: {initiative.focus}
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {initiative.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 text-[11px] text-amber-800 flex items-start gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{initiative.statusNotice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <LaceDivider className="mb-14" />

        {/* Area: "Quero divulgar meu trabalho" */}
        <div
          ref={formSectionRef}
          id="divulgar-trabalho"
          className="bg-white rounded-xl border border-stone-200 p-6 sm:p-10 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Guide & Transparency Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs uppercase tracking-widest text-teal-800 font-semibold mb-2">
                  Cadastro Gratuito de Trabalhadores e Comércios
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 [text-wrap:balance]">
                  Quero divulgar meu trabalho
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
                  Você é rendeira, labirinteira, artesão, pescador, marisqueira, agricultor familiar, doceira, feirante ou pequeno comerciante em Nísia Floresta? Envie seus dados para participar da vitrine comunitária.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-stone-200 text-xs text-stone-600 leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-teal-800 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block">Revisão antes da publicação</strong>
                    Todos os cadastros passam por verificação editorial para confirmar informações e garantir segurança antes de irem ao ar.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-800 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block">Privacidade e autorização</strong>
                    Telefones, endereços, redes sociais e fotografias só são publicados com sua autorização expressa.
                  </div>
                </div>
              </div>

              {/* Local Pending Submissions Preview */}
              {pendingSubmissions.length > 0 && (
                <div className="pt-5 border-t border-stone-200 space-y-3">
                  <div className="text-xs font-semibold text-stone-800">
                    Solicitações enviadas neste dispositivo ({pendingSubmissions.length})
                  </div>
                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {pendingSubmissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="p-3.5 rounded-lg bg-stone-50 border border-stone-200 text-xs space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <strong className="text-stone-900 font-serif text-sm">
                            {sub.fullNameOrBusiness}
                          </strong>
                          <button
                            type="button"
                            onClick={() => handleDeleteLocalSubmission(sub.id)}
                            className="text-stone-400 hover:text-rose-700 p-0.5 cursor-pointer"
                            title="Remover rascunho local"
                            aria-label={`Remover solicitação de ${sub.fullNameOrBusiness}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-stone-500">
                          {sub.community} · {sub.activityType}
                        </div>
                        <div className="inline-flex items-center gap-1 text-amber-800 font-medium">
                          <Clock className="w-3 h-3" />
                          <span>Em revisão antes da publicação · {sub.submittedAt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Interactive Registration Form */}
            <div className="lg:col-span-7">
              {submittedReceipt ? (
                <div className="p-6 sm:p-8 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-4">
                  <div className="flex items-center gap-2.5 text-emerald-900">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                    <h4 className="font-serif text-xl font-bold">
                      Cadastro recebido para revisão!
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    Obrigado, <strong>{submittedReceipt.fullNameOrBusiness}</strong>. Sua solicitação foi registrada com o status <strong>“Em revisão antes da publicação”</strong>. Após a conferência dos dados e da autorização, o perfil poderá integrar a galeria pública de <em>Gente que Faz Nísia Floresta</em>.
                  </p>

                  <div className="p-4 rounded-md bg-white border border-emerald-200/80 text-xs text-stone-600 space-y-1.5">
                    <div>
                      <strong>Comunidade:</strong> {submittedReceipt.community}
                    </div>
                    <div>
                      <strong>Atividade:</strong> {submittedReceipt.activityType}
                    </div>
                    <div>
                      <strong>Contato informado:</strong> {submittedReceipt.phone}
                    </div>
                    <div>
                      <strong>Redes sociais:</strong> {submittedReceipt.socialMedia}
                    </div>
                    <div>
                      <strong>Fotografias anexadas:</strong> {submittedReceipt.photos.length}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedReceipt(null)}
                    className="px-4 py-2.5 bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    Enviar outro cadastro
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitForm} className="space-y-4">
                  {formError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="worker-name"
                        className="block text-xs font-semibold text-stone-800 mb-1.5"
                      >
                        Nome completo ou nome do empreendimento *
                      </label>
                      <input
                        id="worker-name"
                        type="text"
                        required
                        value={fullNameOrBusiness}
                        onChange={(e) => setFullNameOrBusiness(e.target.value)}
                        placeholder="Ex: Maria José · Doces da Lagoa"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-md text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="worker-community"
                        className="block text-xs font-semibold text-stone-800 mb-1.5"
                      >
                        Comunidade ou localidade *
                      </label>
                      <select
                        id="worker-community"
                        value={community}
                        onChange={(e) => setCommunity(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-md text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
                      >
                        {NISIA_COMMUNITIES.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {community === 'Outra comunidade de Nísia Floresta' && (
                    <div>
                      <label
                        htmlFor="worker-custom-community"
                        className="block text-xs font-semibold text-stone-800 mb-1.5"
                      >
                        Especifique o bairro ou comunidade *
                      </label>
                      <input
                        id="worker-custom-community"
                        type="text"
                        required
                        value={customCommunity}
                        onChange={(e) => setCustomCommunity(e.target.value)}
                        placeholder="Nome do distrito, comunidade ou sítio"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-md text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="worker-activity"
                      className="block text-xs font-semibold text-stone-800 mb-1.5"
                    >
                      Tipo de atividade *
                    </label>
                    <select
                      id="worker-activity"
                      value={activityType}
                      onChange={(e) => setActivityType(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-md text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
                    >
                      {ACTIVITY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="worker-description"
                      className="block text-xs font-semibold text-stone-800 mb-1.5"
                    >
                      Descrição do trabalho (produtos, serviços e história) *
                    </label>
                    <textarea
                      id="worker-description"
                      rows={4}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Conte o que você produz ou comercializa, há quanto tempo trabalha nessa área e como os clientes podem encomendar ou visitar..."
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-md text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="worker-phone"
                        className="block text-xs font-semibold text-stone-800 mb-1.5"
                      >
                        Telefone ou WhatsApp *
                      </label>
                      <input
                        id="worker-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(84) 99999-9999"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-md text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="worker-social"
                        className="block text-xs font-semibold text-stone-800 mb-1.5"
                      >
                        Instagram ou outras redes sociais
                      </label>
                      <input
                        id="worker-social"
                        type="text"
                        value={socialMedia}
                        onChange={(e) => setSocialMedia(e.target.value)}
                        placeholder="@seuinstagram ou página"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-md text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Product Photo Upload */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1.5">
                      Fotografias dos produtos ou do trabalho (até 3 imagens)
                    </label>
                    <div className="p-4 rounded-lg border border-dashed border-stone-300 bg-stone-50/70">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="text-xs text-stone-600">
                          Envie fotos reais do seu artesanato, pescados, alimentos ou espaço comercial (máx. 4 MB cada).
                        </div>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={photos.length >= 3}
                          className="px-3.5 py-2 bg-white border border-stone-300 hover:border-sky-600 text-stone-800 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Selecionar fotos</span>
                        </button>
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="sr-only"
                        aria-label="Selecionar fotografias dos produtos"
                      />

                      {photos.length > 0 && (
                        <div className="mt-4 grid grid-cols-3 gap-3">
                          {photos.map((photo, index) => (
                            <div
                              key={index}
                              className="relative aspect-4/3 rounded-md overflow-hidden border border-stone-200 bg-white"
                            >
                              <img
                                src={photo.dataUrl}
                                alt={photo.name}
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemovePhoto(index)}
                                className="absolute top-1.5 right-1.5 p-1 rounded-full bg-stone-900/80 text-white hover:bg-rose-700 transition-colors cursor-pointer"
                                aria-label={`Remover foto ${photo.name}`}
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Privacy & Publication Consent */}
                  <div className="p-3.5 rounded-md bg-stone-50 border border-stone-200">
                    <label className="flex items-start gap-2.5 text-xs text-stone-700 leading-relaxed cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consentAuthorized}
                        onChange={(e) => setConsentAuthorized(e.target.checked)}
                        className="mt-0.5 rounded border-stone-300 text-sky-800 focus:ring-sky-600"
                      />
                      <span>
                        <strong>Autorização de privacidade e divulgação:</strong> Declaro que as informações enviadas são verdadeiras e autorizo a revisão editorial e eventual publicação do nome/empreendimento, descrição, fotografias anexadas e contato comercial nesta seção.
                      </span>
                    </label>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-[11px] text-stone-500">
                      * Campos obrigatórios · Publicação gratuita sujeita à revisão prévia.
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-sky-800 hover:bg-sky-900 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Enviar solicitação para revisão
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Worker Profile Detail Modal */}
      <WorkerProfileModal
        profile={activeProfile}
        onClose={() => setActiveProfile(null)}
        onRegisterSegment={(segmentLabel) => scrollToFormWithActivity(segmentLabel)}
      />
    </section>
  );
};
