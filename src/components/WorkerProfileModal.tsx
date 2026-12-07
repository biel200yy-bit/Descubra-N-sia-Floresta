import React, { useState } from 'react';
import {
  X,
  MapPin,
  Phone,
  Share2,
  CheckCircle2,
  Clock,
  ArrowLeft,
  ExternalLink,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import { WorkerProfile } from '../data/people';

interface WorkerProfileModalProps {
  profile: WorkerProfile | null;
  onClose: () => void;
  onRegisterSegment: (categoryLabel: string) => void;
}

export const WorkerProfileModal: React.FC<WorkerProfileModalProps> = ({
  profile,
  onClose,
  onRegisterSegment,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!profile) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="worker-profile-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-xs flex justify-center p-3 sm:p-6 lg:p-10"
    >
      <div className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden my-auto border border-stone-200 flex flex-col max-h-[92vh]">
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onClose}
              className="text-stone-600 hover:text-stone-900 text-xs font-semibold flex items-center gap-1.5 px-2.5 py-1.5 rounded-md hover:bg-stone-200/60 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar</span>
            </button>
            <span className="text-stone-300" aria-hidden="true">|</span>
            <span className="text-xs text-stone-500 font-medium truncate">
              {profile.categoryLabel}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 rounded-md transition-colors cursor-pointer shrink-0"
            aria-label="Fechar perfil"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
          {/* Header Image */}
          <div className="relative aspect-16/10 rounded-lg overflow-hidden bg-stone-100 border border-stone-200">
            {!imgFailed ? (
              <img
                src={profile.image}
                alt={profile.imageAlt}
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-amber-50 text-stone-600 p-6 text-center">
                <HeartHandshake className="w-10 h-10 text-sky-800 mb-2" />
                <span className="font-serif font-bold text-base text-stone-900">{profile.name}</span>
                <span className="text-xs text-stone-500 mt-1">{profile.community}</span>
              </div>
            )}
          </div>

          {/* Unboxed Metadata & Title */}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-2">
              <span className="font-semibold text-sky-800">{profile.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.community}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-stone-600">
                {profile.isCollectiveVerified ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                ) : (
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                )}
                <span>{profile.verificationNote}</span>
              </span>
            </div>

            <h2
              id="worker-profile-title"
              className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight [text-wrap:balance]"
            >
              {profile.name}
            </h2>
          </div>

          {/* Delicate Lace-Inspired Divider */}
          <div className="flex items-center gap-3 text-amber-700/40" aria-hidden="true">
            <div className="h-px flex-1 bg-stone-200" />
            <svg width="84" height="12" viewBox="0 0 84 12" fill="none">
              <path
                d="M2 6L8 1L14 6L8 11L2 6ZM18 6L24 1L30 6L24 11L18 6ZM36 6L42 1L48 6L42 11L36 6ZM54 6L60 1L66 6L60 11L54 6ZM70 6L76 1L82 6L76 11L70 6Z"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <div className="h-px flex-1 bg-stone-200" />
          </div>

          {/* Work Story */}
          <div className="space-y-3">
            <h3 className="text-base font-serif font-bold text-stone-900">
              História e Significado do Trabalho
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {profile.story}
            </p>
          </div>

          {/* Products & Services */}
          <div className="pt-5 border-t border-stone-200">
            <h3 className="text-base font-serif font-bold text-stone-900 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-700" />
              <span>Produtos e Serviços Oferecidos</span>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-stone-700">
              {profile.productsOrServices.map((item, idx) => (
                <li
                  key={idx}
                  className="p-3 rounded-md bg-stone-50 border border-stone-200/80 flex items-start gap-2"
                >
                  <span className="text-sky-700 font-bold" aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location, Contact & Social Media */}
          <div className="pt-5 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-stone-50 border border-stone-200 space-y-2">
              <div className="flex items-center gap-2 font-serif font-bold text-stone-900 text-sm">
                <MapPin className="w-4 h-4 text-sky-800 shrink-0" />
                <span>Comunidade e Localização</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 font-medium">
                {profile.community}
              </p>
              <p className="text-xs text-stone-600 leading-relaxed">
                {profile.address}
              </p>
              {!profile.addressVerified && (
                <p className="text-[11px] text-amber-800">
                  Endereço detalhado pendente de apuração e autorização de publicação.
                </p>
              )}
            </div>

            <div className="p-4 rounded-lg bg-stone-50 border border-stone-200 space-y-2.5">
              <div className="flex items-center gap-2 font-serif font-bold text-stone-900 text-sm">
                <Phone className="w-4 h-4 text-teal-800 shrink-0" />
                <span>Contato e Redes Sociais</span>
              </div>

              <div className="text-xs text-stone-700 space-y-1">
                <div>
                  <span className="text-stone-500">Telefone / WhatsApp: </span>
                  {profile.whatsappHref ? (
                    <a
                      href={profile.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-teal-800 hover:text-teal-950 underline inline-flex items-center gap-1"
                    >
                      <span>{profile.phoneDisplay}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-stone-600 italic">{profile.phoneDisplay}</span>
                  )}
                </div>
                {profile.phoneSourceNote && (
                  <div className="text-[11px] text-emerald-800">
                    Fonte: {profile.phoneSourceNote}
                  </div>
                )}
              </div>

              <div className="text-xs text-stone-700 flex items-start gap-1.5 pt-1 border-t border-stone-200/70">
                <Share2 className="w-3.5 h-3.5 text-stone-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-stone-500">Redes sociais: </span>
                  <span className="text-stone-600 italic">{profile.socialMedia}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA for individual registration in this segment */}
          <div className="pt-5 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-sky-50/60 p-4 rounded-lg border border-sky-100">
            <div className="text-xs text-stone-700 leading-relaxed">
              <strong className="text-stone-900 block mb-0.5">
                Você atua neste segmento em Nísia Floresta?
              </strong>
              Solicite a divulgação gratuita do seu perfil, produtos e contato autorizado para avaliação editorial.
            </div>
            <button
              onClick={() => {
                onRegisterSegment(profile.categoryLabel);
                onClose();
              }}
              className="px-4 py-2.5 bg-sky-800 hover:bg-sky-900 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Quero divulgar meu trabalho
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-stone-50 border-t border-stone-200 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-stone-500">
            Gente que Faz Nísia Floresta · Dados verificáveis e divulgação autorizada
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
