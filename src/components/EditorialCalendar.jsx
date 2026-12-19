import React, { useMemo, useState } from 'react';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileText,
  Filter,
  Pencil,
  Plus,
  Search,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import {
  CALENDAR_CATEGORIES,
  CALENDAR_MONTHS,
  CALENDAR_PLATFORMS,
  CALENDAR_STATUSES,
  buildPlatformCopy,
} from '../brand/calendar2027';
import { DESIGN_STYLES, VISUAL_ARTWORKS } from '../brand/DynamicVisuals';
import { TEMPLATE_CATALOG } from '../brand/theme';
import { downloadCsvSample } from '../brand/csvUtils';

const MONTH_NAMES_UPPER = [
  '',
  'ENERO',
  'FEBRERO',
  'MARZO',
  'ABRIL',
  'MAYO',
  'JUNIO',
  'JULIO',
  'AGOSTO',
  'SEPTIEMBRE',
  'OCTUBRE',
  'NOVIEMBRE',
  'DICIEMBRE',
];

const PLATFORM_COLORS = {
  Instagram: { bg: 'rgba(193, 53, 132, 0.24)', text: '#F9A8D4', border: 'rgba(244, 114, 182, 0.45)' },
  Facebook: { bg: 'rgba(0, 98, 155, 0.28)', text: '#93C5FD', border: 'rgba(59, 130, 246, 0.45)' },
  LinkedIn: { bg: 'rgba(0, 115, 119, 0.28)', text: '#7DD3FC', border: 'rgba(14, 165, 233, 0.45)' },
  TikTok: { bg: 'rgba(0, 181, 226, 0.22)', text: '#67E8F9', border: 'rgba(34, 211, 238, 0.45)' },
};

export default function EditorialCalendar({
  events,
  onAddEvent,
  onUpdateEvent,
  onCycleStatus,
  onDeleteEvent,
  onOpenInStudio,
}) {
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [selectedPlatform, setSelectedPlatform] = useState('Todas');
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [selectedStatus, setSelectedStatus] = useState('todos');
  const [query, setQuery] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  const [openCopyCardId, setOpenCopyCardId] = useState(null);
  const [copyPlatformTab, setCopyPlatformTab] = useState('instagram'); // 'instagram' | 'linkedin' | 'tiktok'
  const [copiedId, setCopiedId] = useState('');

  const handleCopyPlatformText = async (ev, plat) => {
    const text = buildPlatformCopy(ev, plat);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(`${ev.id}-${plat}`);
    setTimeout(() => setCopiedId(''), 2200);
  };

  const [newEvent, setNewEvent] = useState({
    date: '2027-03-15',
    title: '',
    category: 'evento',
    platforms: ['Instagram', 'Facebook'],
    templateId: 'social-carousel',
    formatId: '4:5',
    designStyle: 'cinematic',
    artworkId: 'dna-glass',
    mode: 'dark',
    hook: '',
    hashtags: '#IEEEEMBSUMSA #IngenieriaBiomedica #UMSA',
  });

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...events]
      .sort((a, b) => a.date.localeCompare(b.date))
      .filter((ev) => {
        if (selectedMonth !== 0 && Number(ev.month) !== selectedMonth) return false;
        if (selectedPlatform !== 'Todas' && !(ev.platforms || []).includes(selectedPlatform)) return false;
        if (selectedCategory !== 'todas' && ev.category !== selectedCategory) return false;
        if (selectedStatus !== 'todos' && ev.status !== selectedStatus) return false;
        if (q) {
          const hay = `${ev.title} ${ev.hook} ${ev.hashtags} ${ev.monthLabel}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }, [events, selectedMonth, selectedPlatform, selectedCategory, selectedStatus, query]);

  const stats = useMemo(() => {
    const total = events.length;
    const published = events.filter((e) => e.status === 'publicado').length;
    const designed = events.filter((e) => e.status === 'disenado').length;
    return { total, published, designed, pct: total ? Math.round(((published + designed * 0.5) / total) * 100) : 0 };
  }, [events]);

  const monthCounts = useMemo(() => {
    const map = {};
    events.forEach((e) => {
      map[e.month] = (map[e.month] || 0) + 1;
    });
    return map;
  }, [events]);

  const handleToggleNewPlatform = (plat) => {
    setNewEvent((prev) => {
      const has = prev.platforms.includes(plat);
      const next = has ? prev.platforms.filter((p) => p !== plat) : [...prev.platforms, plat];
      return { ...prev, platforms: next.length ? next : [plat] };
    });
  };

  const handleStartEditEvent = (ev) => {
    setEditingEventId(ev.id);
    setNewEvent({
      date: ev.date || '2027-03-15',
      title: ev.title || '',
      category: ev.category || 'evento',
      platforms: Array.isArray(ev.platforms) && ev.platforms.length ? ev.platforms : ['Instagram', 'Facebook'],
      templateId: ev.templateId || 'social-carousel',
      formatId: ev.formatId || '4:5',
      designStyle: ev.designStyle || 'cinematic',
      artworkId: ev.artworkId || 'dna-glass',
      mode: ev.mode || 'dark',
      hook: ev.hook || '',
      hashtags: ev.hashtags || '',
      status: ev.status || 'pendiente',
      isCustom: Boolean(ev.isCustom),
    });
    setShowNewForm(true);
  };

  const handleSubmitNew = (e) => {
    e.preventDefault();
    if (!newEvent.title.trim()) return;
    const parts = (newEvent.date || '2027-01-01').split('-');
    const monthNum = Math.min(12, Math.max(1, parseInt(parts[1], 10) || 1));
    const dayStr = String(parseInt(parts[2], 10) || 1).padStart(2, '0');

    if (editingEventId && onUpdateEvent) {
      onUpdateEvent({
        ...newEvent,
        id: editingEventId,
        month: monthNum,
        day: dayStr,
        monthLabel: MONTH_NAMES_UPPER[monthNum] || 'ENERO',
      });
      setEditingEventId(null);
      setShowNewForm(false);
      return;
    }

    onAddEvent({
      ...newEvent,
      id: `cal-custom-${Date.now()}`,
      month: monthNum,
      day: dayStr,
      monthLabel: MONTH_NAMES_UPPER[monthNum] || 'ENERO',
      status: 'pendiente',
      isCustom: true,
    });
    setNewEvent((prev) => ({ ...prev, title: '', hook: '' }));
    setShowNewForm(false);
    setSelectedMonth(monthNum);
  };

  const handleExportCsv = () => {
    const header = 'fecha,mes,titulo,categoria,redes,plantilla,estilo,estado,idea_copy,hashtags';
    const rows = [...events]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((ev) =>
        [
          ev.date,
          ev.monthLabel,
          `"${(ev.title || '').replace(/"/g, '""')}"`,
          CALENDAR_CATEGORIES[ev.category]?.label || ev.category,
          `"${(ev.platforms || []).join(' | ')}"`,
          ev.templateId,
          ev.designStyle || 'cinematic',
          ev.status,
          `"${(ev.hook || '').replace(/"/g, '""')}"`,
          `"${(ev.hashtags || '').replace(/"/g, '""')}"`,
        ].join(',')
      );
    downloadCsvSample('calendario-editorial-ieee-embs-umsa-2027.csv', [header, ...rows].join('\n'));
  };

  const getArtworkThumb = (artworkId) =>
    VISUAL_ARTWORKS.find((a) => a.id === artworkId)?.src || VISUAL_ARTWORKS[0].src;

  const getTemplateShortName = (id) =>
    TEMPLATE_CATALOG.find((t) => t.id === id)?.shortName || id;

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#050d1b] text-slate-100">
      {/* Top Calendar Header & KPI Strip */}
      <div className="shrink-0 bg-[#081529] border-b border-slate-800/90 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#00629B] to-[#7B2377] shadow-lg">
              <CalendarDays size={18} className="text-white" />
            </span>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-white">
                Calendario Editorial Anual 2027 — IEEE EMBS UMSA
              </h1>
              <p className="text-xs text-slate-400">
                Planificación anual activa para Instagram, Facebook, LinkedIn y TikTok · Haz clic en{' '}
                <strong className="text-[#00B5E2]">Diseñar ahora</strong> para abrir cualquier fecha lista en el Studio.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Progress badge */}
          <div className="px-3.5 py-2 rounded-xl bg-[#0c1b36] border border-slate-800 flex items-center gap-3">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Avance 2027
              </div>
              <div className="text-xs font-bold text-white">
                {stats.published} publicados · {stats.designed} diseñados · {stats.total} total
              </div>
            </div>
            <div className="w-16 h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00629B] via-[#7B2377] to-[#00B5E2]"
                style={{ width: `${Math.max(4, stats.pct)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0d1d38] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200"
          >
            <Download size={14} /> Exportar CSV
          </button>

          <button
            type="button"
            onClick={() => setShowNewForm((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#00629B] to-[#7B2377] hover:brightness-110 text-xs font-bold text-white shadow-lg"
          >
            {showNewForm ? <X size={14} /> : <Plus size={14} />}
            <span>{showNewForm ? 'Cerrar' : 'Agregar fecha'}</span>
          </button>
        </div>
      </div>

      {/* Month Ribbon */}
      <div className="shrink-0 bg-[#071225] border-b border-slate-800/80 px-6 py-2.5 flex items-center gap-1.5 overflow-x-auto">
        {CALENDAR_MONTHS.map((m) => {
          const active = selectedMonth === m.id;
          const count = m.id === 0 ? events.length : monthCounts[m.id] || 0;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMonth(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 border ${
                active
                  ? 'bg-[#00629B] border-[#00B5E2] text-white shadow'
                  : 'bg-[#0b1930] border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
              }`}
            >
              <span>{m.short}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filters Row */}
      <div className="shrink-0 bg-[#061022] border-b border-slate-800/70 px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
            <Filter size={12} /> Red:
          </span>
          {['Todas', ...CALENDAR_PLATFORMS].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setSelectedPlatform(p)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                selectedPlatform === p
                  ? 'bg-[#7B2377] border-[#C96BC5] text-white'
                  : 'bg-[#0b1930] border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {p}
            </button>
          ))}

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="ml-1 rounded-lg bg-[#0b1930] border border-slate-700/80 px-2.5 py-1 text-[11px] font-semibold text-slate-200 focus:outline-none focus:border-[#00B5E2]"
          >
            <option value="todas">Todas las categorías</option>
            {Object.entries(CALENDAR_CATEGORIES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg bg-[#0b1930] border border-slate-700/80 px-2.5 py-1 text-[11px] font-semibold text-slate-200 focus:outline-none focus:border-[#00B5E2]"
          >
            <option value="todos">Todos los estados</option>
            {Object.entries(CALENDAR_STATUSES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar fecha, tema o hashtag..."
              className="w-56 rounded-lg bg-[#0b1930] border border-slate-700/80 pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00B5E2]"
            />
          </div>
        </div>
      </div>

      {/* Add New Custom Calendar Event Drawer */}
      {showNewForm && (
        <form
          onSubmit={handleSubmitNew}
          className="shrink-0 bg-[#0b1a33] border-b border-[#00629B]/60 px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-3"
        >
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Fecha 2027</label>
            <input
              type="date"
              required
              value={newEvent.date}
              onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
              className="w-full rounded-lg bg-[#071225] border border-slate-700 px-2.5 py-1.5 text-xs text-white"
            />
          </div>
          <div className="md:col-span-4">
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Título del post / fecha especial</label>
            <input
              required
              placeholder="Ej. Taller de Robótica Médica · Día de la Bioingeniería"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              className="w-full rounded-lg bg-[#071225] border border-slate-700 px-2.5 py-1.5 text-xs text-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Categoría</label>
            <select
              value={newEvent.category}
              onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
              className="w-full rounded-lg bg-[#071225] border border-slate-700 px-2.5 py-1.5 text-xs text-white"
            >
              {Object.entries(CALENDAR_CATEGORIES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Plantilla</label>
            <select
              value={newEvent.templateId}
              onChange={(e) => setNewEvent({ ...newEvent, templateId: e.target.value })}
              className="w-full rounded-lg bg-[#071225] border border-slate-700 px-2.5 py-1.5 text-xs text-white"
            >
              <option value="social-carousel">Carrusel / Efeméride</option>
              <option value="social-event">Evento / Taller</option>
              <option value="social-speaker">Ponente</option>
              <option value="social-board">Directiva / Convoc.</option>
              <option value="video-overlay">Marco Reel / TikTok</option>
              <option value="event-schedule">Cronograma</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Arte 3D</label>
            <select
              value={newEvent.artworkId}
              onChange={(e) => setNewEvent({ ...newEvent, artworkId: e.target.value })}
              className="w-full rounded-lg bg-[#071225] border border-slate-700 px-2.5 py-1.5 text-xs text-white"
            >
              {VISUAL_ARTWORKS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-5">
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Idea / Copy sugerido</label>
            <input
              placeholder="Descripción breve o enfoque científico del post..."
              value={newEvent.hook}
              onChange={(e) => setNewEvent({ ...newEvent, hook: e.target.value })}
              className="w-full rounded-lg bg-[#071225] border border-slate-700 px-2.5 py-1.5 text-xs text-white"
            />
          </div>
          <div className="md:col-span-5">
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Redes destino</label>
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              {CALENDAR_PLATFORMS.map((p) => {
                const on = newEvent.platforms.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleToggleNewPlatform(p)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border ${
                      on ? 'bg-[#00629B] border-[#00B5E2] text-white' : 'bg-[#071225] border-slate-700 text-slate-400'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="md:col-span-2 flex items-end gap-1.5">
            {editingEventId && (
              <button
                type="button"
                onClick={() => {
                  setEditingEventId(null);
                  setShowNewForm(false);
                }}
                className="py-2 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
              >
                Cancelar
              </button>
            )}
            <button
              type="submit"
              className="flex-1 py-2 px-3 rounded-lg bg-[#7B2377] hover:bg-[#932c8e] text-xs font-bold text-white"
            >
              {editingEventId ? 'Actualizar' : 'Guardar fecha'}
            </button>
          </div>
        </form>
      )}

      {/* Calendar Cards Grid */}
      <div className="flex-1 overflow-y-auto studio-scroll p-6">
        {filteredEvents.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-400 gap-2">
            <CalendarDays size={36} className="text-slate-600" />
            <p className="text-sm font-semibold">No hay fechas que coincidan con estos filtros.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-w-[1600px] mx-auto">
            {filteredEvents.map((ev) => {
              const cat = CALENDAR_CATEGORIES[ev.category] || CALENDAR_CATEGORIES.salud;
              const st = CALENDAR_STATUSES[ev.status] || CALENDAR_STATUSES.pendiente;
              const styleObj = DESIGN_STYLES.find((d) => d.id === ev.designStyle) || DESIGN_STYLES[0];
              const thumb = getArtworkThumb(ev.artworkId);

              return (
                <div
                  key={ev.id}
                  className="group rounded-2xl bg-[#09162b] border border-slate-800/90 hover:border-[#00B5E2]/60 overflow-hidden flex flex-col transition-all shadow-lg hover:shadow-[#00629B]/15"
                >
                  {/* Visual Mini Header Banner with Generated 3D Artwork Thumbnail */}
                  <div className="relative h-24 overflow-hidden bg-[#051124] flex items-end justify-between p-3.5">
                    {thumb && (
                      <img
                        src={thumb}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(5,17,36,0.28) 0%, rgba(5,17,36,0.92) 100%)',
                      }}
                    />

                    {/* Date Badge */}
                    <div className="relative z-10 flex items-center gap-2.5">
                      <div
                        className="rounded-xl px-2.5 py-1.5 text-center border border-white/20 shadow-lg backdrop-blur-md"
                        style={{ backgroundColor: cat.color }}
                      >
                        <div className="font-mono text-lg font-bold leading-none text-white">
                          {ev.day}
                        </div>
                        <div className="font-mono text-[9px] font-bold tracking-widest text-white/90 mt-0.5">
                          {(ev.monthLabel || '').slice(0, 3)}
                        </div>
                      </div>
                      <span
                        className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full backdrop-blur-md border border-white/15"
                        style={{ backgroundColor: cat.softBg, color: cat.text }}
                      >
                        {cat.label}
                      </span>
                    </div>

                    {/* Interactive Status Pill */}
                    <button
                      type="button"
                      onClick={() => onCycleStatus(ev.id)}
                      className="relative z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md transition-transform active:scale-95"
                      style={{
                        backgroundColor: st.bg,
                        color: st.text,
                        border: `1px solid ${st.border}`,
                      }}
                      title="Clic para cambiar estado: Pendiente → Diseñado → Publicado"
                    >
                      {ev.status === 'publicado' ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                      <span>{st.label}</span>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <h3 className="text-sm font-bold text-white leading-snug">{ev.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">{ev.hook}</p>
                      {ev.hashtags && (
                        <div className="text-[10.5px] font-mono text-[#00B5E2]/90 truncate">
                          {ev.hashtags}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-800/80">
                      {/* Target Platforms */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1 flex-wrap">
                          {(ev.platforms || []).map((plat) => {
                            const pc = PLATFORM_COLORS[plat] || PLATFORM_COLORS.Instagram;
                            return (
                              <span
                                key={plat}
                                className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                                style={{
                                  backgroundColor: pc.bg,
                                  color: pc.text,
                                  border: `1px solid ${pc.border}`,
                                }}
                              >
                                {plat}
                              </span>
                            );
                          })}
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">
                          {getTemplateShortName(ev.templateId)} · {styleObj.label}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenInStudio(ev)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-[#00629B] to-[#7B2377] hover:brightness-115 text-xs font-bold text-white shadow transition-all"
                        >
                          <Wand2 size={13} />
                          <span>Diseñar en Studio</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenCopyCardId((cur) => (cur === ev.id ? null : ev.id));
                            setCopyPlatformTab(
                              (ev.platforms || []).includes('TikTok') && ev.templateId === 'video-overlay'
                                ? 'tiktok'
                                : 'instagram'
                            );
                          }}
                          className={`inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            openCopyCardId === ev.id
                              ? 'bg-[#00629B] border-[#00B5E2] text-white'
                              : 'bg-[#0d1d38] hover:bg-slate-800 border-slate-700 text-slate-200'
                          }`}
                          title="Ver y copiar Caption IG/FB, LinkedIn o Guion TikTok"
                        >
                          <FileText size={13} />
                          <span>Copy / Guion</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStartEditEvent(ev)}
                          className="p-2 rounded-xl bg-[#0d1d38] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
                          title="Editar fecha, título, texto o hashtags"
                        >
                          <Pencil size={13} />
                        </button>
                        {ev.isCustom && (
                          <button
                            type="button"
                            onClick={() => onDeleteEvent(ev.id)}
                            className="p-2 rounded-xl bg-red-950/50 hover:bg-red-900/60 text-red-300 border border-red-900/50"
                            title="Eliminar fecha personalizada"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>

                      {/* Expandable Copy & TikTok Script Generator Panel */}
                      {openCopyCardId === ev.id && (
                        <div className="mt-2 p-3 rounded-xl bg-[#061124] border border-[#00629B]/60 space-y-2.5">
                          <div className="grid grid-cols-3 gap-1">
                            {[
                              { id: 'instagram', label: 'IG / FB' },
                              { id: 'linkedin', label: 'LinkedIn' },
                              { id: 'tiktok', label: 'Guion TikTok' },
                            ].map((pt) => (
                              <button
                                key={pt.id}
                                type="button"
                                onClick={() => setCopyPlatformTab(pt.id)}
                                className={`py-1 px-1.5 rounded-lg text-[10.5px] font-bold border ${
                                  copyPlatformTab === pt.id
                                    ? 'bg-[#7B2377] border-[#C96BC5] text-white'
                                    : 'bg-[#0b1930] border-slate-800 text-slate-400 hover:text-white'
                                }`}
                              >
                                {pt.label}
                              </button>
                            ))}
                          </div>
                          <textarea
                            readOnly
                            rows={6}
                            value={buildPlatformCopy(ev, copyPlatformTab)}
                            className="w-full rounded-lg bg-[#09162b] border border-slate-800 p-2 text-[11px] text-slate-200 leading-relaxed resize-none focus:outline-none studio-scroll"
                          />
                          <button
                            type="button"
                            onClick={() => handleCopyPlatformText(ev, copyPlatformTab)}
                            className={`w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-[11px] font-bold text-white transition-all ${
                              copiedId === `${ev.id}-${copyPlatformTab}`
                                ? 'bg-[#00843D]'
                                : 'bg-[#00629B] hover:bg-[#0076ba]'
                            }`}
                          >
                            {copiedId === `${ev.id}-${copyPlatformTab}` ? (
                              <>
                                <Check size={13} /> Copiado al portapapeles
                              </>
                            ) : (
                              <>
                                <Copy size={13} /> Copiar {copyPlatformTab === 'tiktok' ? 'guion TikTok' : `caption ${copyPlatformTab.toUpperCase()}`}
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
