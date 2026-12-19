import React, { useState } from 'react';
import { Download, FolderArchive, Layers, Plus, X } from 'lucide-react';
import { LOGO_KIT_ZIP_URL, OFFICIAL_LOGO_KIT } from '../brand/theme';

const GROUPS = [
  { id: 'all', label: 'Todos (13)' },
  { id: 'color', label: 'Color Oficial (4)' },
  { id: 'white', label: 'Blanco / Oscuro (4)' },
  { id: 'black', label: 'Negro B/N (3)' },
  { id: 'avatar', label: 'Avatares (2)' },
];

export default function LogoKitModal({
  open,
  onClose,
  canInsertOnCanvas = true,
  onInsertLogo,
}) {
  const [group, setGroup] = useState('all');

  if (!open) return null;

  const items =
    group === 'all'
      ? OFFICIAL_LOGO_KIT
      : OFFICIAL_LOGO_KIT.filter((item) => item.group === group);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] rounded-2xl bg-[#081529] border border-slate-700/90 shadow-2xl overflow-hidden flex flex-col text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 px-5 py-4 bg-gradient-to-r from-[#002855] via-[#00629B] to-[#7B2377] flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            <FolderArchive size={20} className="text-white shrink-0" />
            <div>
              <h2 className="text-sm font-extrabold text-white leading-tight">
                Kit Oficial de Logos — IEEE EMBS UMSA (13 archivos)
              </h2>
              <p className="text-[10.5px] font-mono text-sky-100/90 uppercase tracking-wider">
                Color · Blanco · Negro Monocromático · Avatares + Guía de uso
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={LOGO_KIT_ZIP_URL}
              download="ieee-embs-umsa-logos-oficiales.zip"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 text-[#002855] text-xs font-extrabold shadow-lg transition-colors"
            >
              <Download size={14} />
              <span>Descargar todos (.ZIP · 3.3 MB)</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              aria-label="Cerrar"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="shrink-0 px-5 py-2.5 bg-[#0a182f] border-b border-slate-800 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            {GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroup(g.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  group === g.id
                    ? 'bg-[#00629B] text-white'
                    : 'bg-[#0d1d38] text-slate-400 hover:text-white'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <span className="text-[11px] text-slate-400 hidden sm:inline">
            {canInsertOnCanvas
              ? 'Descarga individualmente o insértalos directo en el lienzo como capa arrastrable'
              : 'Descarga individualmente o en paquete .ZIP'}
          </span>
        </div>

        {/* Logos Grid */}
        <div className="flex-1 overflow-y-auto studio-scroll p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {items.map((logo) => (
              <div
                key={logo.id}
                className="rounded-xl bg-[#0c1a33] border border-slate-800 hover:border-[#00B5E2]/60 overflow-hidden flex flex-col transition-all"
              >
                <div
                  className={`h-32 p-4 flex items-center justify-center relative ${
                    logo.previewBg === 'dark' ? 'bg-[#051124]' : 'bg-white'
                  }`}
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="max-h-full max-w-full object-contain block"
                    loading="lazy"
                  />
                  <span
                    className={`absolute top-2 right-2 text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                      logo.previewBg === 'dark'
                        ? 'bg-white/10 text-sky-200'
                        : 'bg-slate-900/10 text-slate-700'
                    }`}
                  >
                    {logo.filename.endsWith('.jpg') ? 'JPG' : 'PNG'}
                  </span>
                </div>

                <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">{logo.name}</div>
                    <div className="text-[10.5px] text-slate-400 mt-0.5 leading-snug">{logo.usage}</div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {canInsertOnCanvas && onInsertLogo && (
                      <button
                        type="button"
                        onClick={() => {
                          onInsertLogo(logo);
                          onClose();
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-[11px] font-bold text-white"
                        title="Insertar este logo oficial en el lienzo como capa arrastrable"
                      >
                        <Plus size={12} /> En lienzo
                      </button>
                    )}
                    <a
                      href={logo.src}
                      download={logo.filename}
                      className={`${
                        canInsertOnCanvas && onInsertLogo ? '' : 'flex-1'
                      } inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200`}
                      title={`Descargar ${logo.filename}`}
                    >
                      <Download size={12} /> {canInsertOnCanvas ? 'Bajar' : 'Descargar'}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 px-5 py-2.5 bg-[#071122] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5">
            <Layers size={13} className="text-[#00B5E2]" />
            El paquete .ZIP incluye las 13 versiones oficiales + guía <code className="text-slate-200">LEEME_USO_DE_LOGOS.txt</code>
          </span>
          <a
            href={LOGO_KIT_ZIP_URL}
            download="ieee-embs-umsa-logos-oficiales.zip"
            className="font-bold text-[#00B5E2] hover:underline"
          >
            Descargar .ZIP completo
          </a>
        </div>
      </div>
    </div>
  );
}
