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

/**
 * Compresses large phone photos in-browser before uploading to Supabase Storage (5 MB limit).
 * Preserves SVG untouched and preserves PNG transparency for logos/signatures.
 */
export async function compressImageForUpload(file, kind = 'photo') {
  if (!file || file.type === 'image/svg+xml') return file;
  if (!file.type || !file.type.startsWith('image/')) return file;

  const isAlphaAsset = kind === 'signature' || kind === 'coLogo' || kind === 'sponsorLogo';
  const maxDim = isAlphaAsset ? 900 : 1280;

  // Small already-optimized files (< 450 KB) pass straight through
  if (file.size <= 450 * 1024 && !isAlphaAsset) return file;

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      try {
        let { naturalWidth: w, naturalHeight: h } = img;
        if (!w || !h) {
          URL.revokeObjectURL(objectUrl);
          resolve(file);
          return;
        }
        const scale = Math.min(1, maxDim / Math.max(w, h));
        const targetW = Math.max(1, Math.round(w * scale));
        const targetH = Math.max(1, Math.round(h * scale));

        // If already small enough and no resize needed for alpha asset, return original
        if (scale === 1 && file.size <= 600 * 1024) {
          URL.revokeObjectURL(objectUrl);
          resolve(file);
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const outMime = isAlphaAsset ? 'image/png' : 'image/jpeg';
        const outExt = isAlphaAsset ? 'png' : 'jpg';
        const quality = isAlphaAsset ? undefined : 0.85;

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(objectUrl);
            if (!blob || blob.size >= file.size) {
              resolve(file);
              return;
            }
            const baseName = (file.name || kind).replace(/\.[^.]+$/, '');
            resolve(new File([blob], `${baseName}.${outExt}`, { type: outMime }));
          },
          outMime,
          quality
        );
      } catch {
        URL.revokeObjectURL(objectUrl);
        resolve(file);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };
    img.src = objectUrl;
  });
}

export async function uploadSharedMediaFile(file, slotKey, kind, label = '') {
  if (!supabase) return { data: null, error: new Error('Supabase no configurado') };
  const preparedFile = await compressImageForUpload(file, kind);
  const cleanName = sanitizeFilename(preparedFile.name || `${slotKey}.png`);
  const safeSlot = slotKey.replace(/[^a-zA-Z0-9_-]/g, '_');
  const storagePath = `${kind}/${safeSlot}_${Date.now()}_${cleanName}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(storagePath, preparedFile, {
      upsert: true,
      contentType: preparedFile.type || 'image/png',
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

export async function uploadFreeformImageFile(file) {
  if (!supabase) return { url: null, error: new Error('Supabase no configurado') };
  const prepared = await compressImageForUpload(file, 'photo');
  const cleanName = sanitizeFilename(prepared.name || 'foto.jpg');
  const storagePath = `freeform/${Date.now()}_${cleanName}`;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(storagePath, prepared, {
    upsert: true,
    contentType: prepared.type || 'image/jpeg',
    cacheControl: '3600',
  });
  if (error) return { url: null, error };
  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath);
  return { url: data?.publicUrl || null, error: null };
}

// ---- Global Studio Settings (Official shared defaults across all devices) ----
export async function fetchStudioSettings() {
  if (!supabase) return { data: null, error: new Error('Supabase no configurado') };
  const { data, error } = await supabase.from('studio_settings').select('key, value');
  if (error) return { data: null, error };
  const map = {};
  for (const row of data || []) {
    map[row.key] = row.value;
  }
  return { data: map, error: null };
}

export async function upsertStudioSetting(key, value) {
  if (!supabase) return { error: new Error('Supabase no configurado') };
  const { error } = await supabase.from('studio_settings').upsert(
    {
      key,
      value,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );
  return { error };
}
