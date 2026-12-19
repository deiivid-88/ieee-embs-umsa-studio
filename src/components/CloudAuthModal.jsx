import React, { useState } from 'react';
import {
  Cloud,
  CloudUpload,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function CloudAuthModal({
  open,
  onClose,
  user,
  cloudStatus,
  calendarCount,
  cloudCalendarCount = 0,
  onSyncNow,
  onSeedCalendarToCloud,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  if (!open) return null;

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setErrorMsg('');
    setInfoMsg('');
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setErrorMsg(
          error.message.includes('Invalid login')
            ? 'Correo o contraseña incorrectos. Verifica las credenciales de Directiva.'
            : error.message
        );
      } else {
        setInfoMsg('Sesión iniciada. Ya puedes editar y subir archivos compartidos.');
        setPassword('');
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    setLoading(true);
    setErrorMsg('');
    setInfoMsg('');
    await supabase.auth.signOut();
    setLoading(false);
    setInfoMsg('Sesión cerrada. Modo lectura pública activo.');
  };

  const handleSeed = async () => {
    setLoading(true);
    setErrorMsg('');
    setInfoMsg('');
    try {
      await onSeedCalendarToCloud();
      setInfoMsg('Calendario base sincronizado en Supabase para toda la Directiva.');
    } catch (err) {
      setErrorMsg(err?.message || 'No se pudo subir el calendario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#081529] border border-slate-700/90 shadow-2xl overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#002855] via-[#00629B] to-[#7B2377] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Cloud size={18} className="text-white" />
            <div>
              <h2 className="text-sm font-extrabold leading-tight text-white">
                Nube Compartida · Directiva 2027
              </h2>
              <p className="text-[10.5px] font-mono text-sky-100/90 uppercase tracking-wider">
                Supabase Realtime · IEEE EMBS UMSA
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

        <div className="p-5 space-y-4">
          {/* Status Summary */}
          <div className="rounded-xl bg-[#0c1d38] border border-slate-700/70 p-3 text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Estado de conexión:</span>
              <span
                className={`font-bold ${
                  cloudStatus === 'synced'
                    ? 'text-emerald-300'
                    : cloudStatus === 'syncing'
                      ? 'text-[#00B5E2]'
                      : 'text-amber-300'
                }`}
              >
                {cloudStatus === 'synced'
                  ? 'Conectado en vivo'
                  : cloudStatus === 'syncing'
                    ? 'Sincronizando...'
                    : 'Modo local (respaldo)'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Permisos actuales:</span>
              <span className="inline-flex items-center gap-1 font-bold text-white">
                {user ? (
                  <>
                    <ShieldCheck size={13} className="text-emerald-400" />
                    Directiva (Edición + Fotos)
                  </>
                ) : (
                  <>
                    <Lock size={13} className="text-slate-400" />
                    Lectura pública
                  </>
                )}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Fechas cargadas:</span>
              <span className="font-mono font-semibold text-slate-200">{calendarCount}</span>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-lg bg-red-950/60 border border-red-700/70 px-3 py-2 text-xs text-red-200">
              {errorMsg}
            </div>
          )}
          {infoMsg && (
            <div className="rounded-lg bg-emerald-950/60 border border-emerald-700/70 px-3 py-2 text-xs text-emerald-200">
              {infoMsg}
            </div>
          )}

          {user ? (
            <div className="space-y-3">
              <div className="rounded-xl bg-[#0b1930] border border-emerald-700/50 p-3 text-xs">
                <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 mb-0.5">
                  Sesión activa
                </div>
                <div className="font-bold text-white break-all">{user.email}</div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Cada cambio en el Calendario 2027, presets guardados y fotos/logos que subas se sincroniza para todos.
                </p>
              </div>

              <div className={cloudCalendarCount === 0 ? 'grid grid-cols-2 gap-2' : ''}>
                <button
                  type="button"
                  onClick={onSyncNow}
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#00629B] hover:bg-[#0076ba] text-xs font-bold text-white disabled:opacity-50"
                >
                  <RefreshCw size={13} /> Actualizar ahora
                </button>
                {cloudCalendarCount === 0 && (
                  <button
                    type="button"
                    onClick={handleSeed}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white disabled:opacity-50"
                  >
                    <CloudUpload size={13} /> Subir calendario
                  </button>
                )}
              </div>
              {cloudCalendarCount > 0 && (
                <div className="text-[11px] text-emerald-300/90 bg-emerald-950/35 border border-emerald-800/60 rounded-lg px-3 py-1.5 text-center">
                  Calendario en nube activo ({cloudCalendarCount} fechas). Los cambios se guardan solos.
                </div>
              )}

              <button
                type="button"
                onClick={handleSignOut}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 disabled:opacity-50"
              >
                <LogOut size={13} /> Cerrar sesión
              </button>
            </div>
          ) : (
            <form onSubmit={handleSignIn} className="space-y-3">
              <p className="text-[11.5px] text-slate-300 leading-relaxed">
                Cualquiera puede ver el calendario y descargar piezas. Inicia sesión con una cuenta de la{' '}
                <strong>Directiva Electa 2027</strong> para guardar cambios compartidos y subir fotos oficiales.
              </p>

              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Correo de Directivo
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tesorero@ieee-embs-umsa.org"
                  className="w-full rounded-lg bg-[#0d1b33] border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00B5E2]"
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Contraseña
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg bg-[#0d1b33] border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00B5E2]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-3 rounded-lg bg-gradient-to-r from-[#00629B] to-[#7B2377] hover:brightness-110 text-xs font-bold text-white shadow disabled:opacity-50"
              >
                {loading ? 'Verificando...' : 'Iniciar sesión de Directiva'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
