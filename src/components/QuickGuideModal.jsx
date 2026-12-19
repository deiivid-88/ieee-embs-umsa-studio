import React from 'react';
import {
  Cloud,
  Download,
  HelpCircle,
  Palette,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';

export default function QuickGuideModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#081529] border border-slate-700/90 shadow-2xl overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-gradient-to-r from-[#002855] via-[#00629B] to-[#7B2377] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <HelpCircle size={18} className="text-white" />
            <div>
              <h2 className="text-sm font-extrabold text-white leading-tight">
                Guía Rápida — Directiva 2027
              </h2>
              <p className="text-[10.5px] font-mono text-sky-100/90 uppercase tracking-wider">
                IEEE EMBS UMSA · Brand Studio
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            aria-label="Cerrar"
          >
            <X size={15} />
          </button>
        </div>

        <div className="p-5 space-y-3 text-xs leading-relaxed text-slate-300">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#0c1d38] border border-slate-800">
            <Cloud size={18} className="text-[#00B5E2] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-0.5">1. Nube Compartida (Supabase)</div>
              Cualquier persona con el enlace puede ver el calendario y descargar piezas. Solo los 5 directivos que inicien sesión en el botón <strong>Nube</strong> pueden editar fechas, guardar presets, fijar datos oficiales o subir fotos/logos para todos.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#0c1d38] border border-slate-800">
            <Palette size={18} className="text-[#D482D0] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-0.5">2. Tres estilos y Arte 3D</div>
              En la barra superior del lienzo puedes cambiar entre <strong>1. Poster 3D</strong>, <strong>2. Editorial Split</strong> y <strong>3. Tech Dinámico</strong>. En la pestaña <strong>Estilo & Guías</strong> tienes los 16 artes 3D biomédicos.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#0c1d38] border border-slate-800">
            <Download size={18} className="text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-0.5">3. Exportación nítida</div>
              Usa <strong>2×</strong> (recomendado) para PNG/JPG de redes y WhatsApp. En <strong>Documentos</strong> y <strong>Credenciales</strong> usa <strong>PDF / Imprimir</strong> para salida vectorial exacta en Carta/A4.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#0c1d38] border border-slate-800">
            <ShieldCheck size={18} className="text-[#FFA300] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-0.5">4. Regla rápida de logos IEEE</div>
              El Studio ya aplica automáticamente el logo <strong>blanco</strong> sobre fondos oscuros y el logo <strong>color</strong> sobre fondos claros. Las fotos grandes del celular se comprimen solas al subirlas.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#0c1d38] border border-slate-800">
            <Smartphone size={18} className="text-[#00B5E2] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-0.5">5. Instalar como app (PWA)</div>
              En Chrome/Edge (PC o Android) haz clic en <strong>Instalar app</strong> o en Safari (iPhone) → <strong>Compartir → Agregar a pantalla de inicio</strong> para tener acceso directo.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
