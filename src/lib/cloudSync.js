import { supabase } from './supabaseClient';

const MEDIA_BUCKET = 'embs-media';

// ---- Calendar 2027 Mappers ----
export function mapDbToCalendarEvent(row) {
  return {
    id: row.id,
    date: row.date,
    month: row.month,
    day: row.day,
    monthLabel: row.month_label,
    title: row.title,
    category: row.category,
    platforms: Array.isArray(row.platforms) ? row.platforms : ['Instagram', 'Facebook'],
    templateId: row.template_id,
    formatId: row.format_id,
    designStyle: row.design_style,
    artworkId: row.artwork_id,
    mode: row.mode,
    hook: row.hook || '',
    hashtags: row.hashtags || '',
    status: row.status || 'pendiente',
    isCustom: Boolean(row.is_custom),
  };
}

export function mapCalendarEventToDb(ev) {
  return {
    id: ev.id,
    date: ev.date,
    month: Number(ev.month) || 1,
    day: String(ev.day || '01').padStart(2, '0'),
    month_label: ev.monthLabel || 'ENERO',
    title: ev.title,
    category: ev.category || 'evento',
    platforms: Array.isArray(ev.platforms) ? ev.platforms : ['Instagram', 'Facebook'],
    template_id: ev.templateId || 'social-carousel',
    format_id: ev.formatId || '4:5',
    design_style: ev.designStyle || 'cinematic',
    artwork_id: ev.artworkId || 'dna-glass',
    mode: ev.mode || 'dark',
    hook: ev.hook || '',
    hashtags: ev.hashtags || '',
    status: ev.status || 'pendiente',
    is_custom: Boolean(ev.isCustom),
    updated_at: new Date().toISOString(),
  };
}

export async function fetchCloudCalendar() {
  if (!supabase) return { data: null, error: new Error('Supabase no configurado') };
  const { data, error } = await supabase
    .from('calendar_events')
    .select('*')
    .order('date', { ascending: true });
  if (error) return { data: null, error };
  return { data: (data || []).map(mapDbToCalendarEvent), error: null };
}

export async function upsertCloudCalendarEvent(ev) {
  if (!supabase) return { error: new Error('Supabase no configurado') };
  const { error } = await supabase
    .from('calendar_events')
    .upsert(mapCalendarEventToDb(ev), { onConflict: 'id' });
  return { error };
}

export async function upsertCloudCalendarBatch(events) {
  if (!supabase) return { error: new Error('Supabase no configurado') };
  const payload = events.map(mapCalendarEventToDb);
  const { error } = await supabase
    .from('calendar_events')
    .upsert(payload, { onConflict: 'id' });
  return { error };
}

export async function deleteCloudCalendarEvent(id) {
  if (!supabase) return { error: new Error('Supabase no configurado') };
  const { error } = await supabase.from('calendar_events').delete().eq('id', id);
  return { error };
}

// ---- Shared Presets ----
export async function fetchCloudPresets() {
  if (!supabase) return { data: null, error: new Error('Supabase no configurado') };
  const { data, error } = await supabase
    .from('shared_presets')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) return { data: null, error };
  return {
    data: (data || []).map((row) => ({
      id: row.id,
      name: row.name,
      templateId: row.template_id,
      themeMode: row.theme_mode,
      data: row.data,
      style: row.style,
      isCloud: true,
    })),
    error: null,
  };
}

export async function upsertCloudPreset(preset, userId = null) {
  if (!supabase) return { error: new Error('Supabase no configurado') };
  const { error } = await supabase.from('shared_presets').upsert(
    {
      id: preset.id,
      name: preset.name,
      template_id: preset.templateId,
      theme_mode: preset.themeMode || 'dark',
      data: preset.data,
      style: preset.style || null,
      created_by: userId || null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );
  return { error };
}

export async function deleteCloudPreset(id) {
  if (!supabase) return { error: new Error('Supabase no configurado') };
  const { error } = await supabase.from('shared_presets').delete().eq('id', id);
  return { error };
}

// ---- Shared Media (Storage + Registry Table) ----
export function buildMediaPatchFromRows(rows = []) {
  const boardPhotos = {};
  const coLogos = [];
  const sponsorLogos = [];
  const signatures = [null, null, null];
  let photo = null;
  let customArtwork = null;
  const storagePaths = {};

  for (const row of rows) {
    storagePaths[row.slot_key] = row.storage_path;
    if (row.kind === 'photo') {
      photo = row.public_url;
    } else if (row.kind === 'customArtwork') {
      customArtwork = row.public_url;
    } else if (row.kind === 'board') {
      const memberId = row.slot_key.replace(/^board:/, '');
      boardPhotos[memberId] = row.public_url;
    } else if (row.kind === 'coLogo') {
      const id = row.slot_key.replace(/^co:/, '');
      coLogos.push({ id, name: row.name || 'Co-organizador', dataUrl: row.public_url, storagePath: row.storage_path });
    } else if (row.kind === 'sponsorLogo') {
      const id = row.slot_key.replace(/^sponsor:/, '');
      sponsorLogos.push({ id, name: row.name || 'Auspiciador', dataUrl: row.public_url, storagePath: row.storage_path });
    } else if (row.kind === 'signature') {
      const idx = parseInt(row.slot_key.replace(/^sig:/, ''), 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < 3) {
        signatures[idx] = row.public_url;
      }
    }
  }

  return { photo, customArtwork, boardPhotos, coLogos, sponsorLogos, signatures, storagePaths };
}

export async function fetchCloudMediaRows() {
  if (!supabase) return { data: null, error: new Error('Supabase no configurado') };
  const { data, error } = await supabase
    .from('shared_media')
    .select('*')
    .order('updated_at', { ascending: true });
  return { data, error };
}

function sanitizeFilename(name = 'archivo.png') {
  return String(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60);
}

export async function uploadSharedMediaFile(file, slotKey, kind, label = '') {
  if (!supabase) return { data: null, error: new Error('Supabase no configurado') };
  const cleanName = sanitizeFilename(file.name || `${slotKey}.png`);
  const safeSlot = slotKey.replace(/[^a-zA-Z0-9_-]/g, '_');
  const storagePath = `${kind}/${safeSlot}_${Date.now()}_${cleanName}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(storagePath, file, {
      upsert: true,
      contentType: file.type || 'image/png',
      cacheControl: '3600',
    });

  if (uploadError) return { data: null, error: uploadError };

  const { data: urlData } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath);
  const publicUrl = urlData?.publicUrl;

  const { error: dbError } = await supabase.from('shared_media').upsert(
    {
      slot_key: slotKey,
      kind,
      name: label || file.name?.replace(/\.[^.]+$/, '') || kind,
      storage_path: storagePath,
      public_url: publicUrl,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'slot_key' }
  );

  if (dbError) return { data: null, error: dbError };
  return { data: { slotKey, publicUrl, storagePath }, error: null };
}

export async function deleteSharedMediaSlot(slotKey, storagePath = null) {
  if (!supabase) return { error: new Error('Supabase no configurado') };
  if (storagePath) {
    await supabase.storage.from(MEDIA_BUCKET).remove([storagePath]);
  }
  const { error } = await supabase.from('shared_media').delete().eq('slot_key', slotKey);
  return { error };
}
