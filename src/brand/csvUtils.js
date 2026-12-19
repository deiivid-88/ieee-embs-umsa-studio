import { BADGE_ROLES } from './theme';

function stripAccents(str = '') {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * RFC-4180 compliant CSV parser supporting BOTH comma (,) and semicolon (;) from Spanish Excel,
 * quoted values, and UTF-8 BOM.
 */
export function parseCsvRecords(rawText = '') {
  const cleaned = String(rawText || '').replace(/^\uFEFF/, '').trim();
  if (!cleaned) return [];

  // Auto-detect delimiter from first non-empty line (Spanish Excel frequently saves with ';')
  const firstLine = cleaned.split(/\r?\n/)[0] || '';
  const semicolonCount = (firstLine.match(/;/g) || []).length;
  const commaCount = (firstLine.match(/,/g) || []).length;
  const delim = semicolonCount > commaCount ? ';' : ',';

  const rows = [];
  let currentRow = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    const next = cleaned[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delim) {
      currentRow.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      currentRow.push(field.trim());
      if (currentRow.some((c) => c !== '')) rows.push(currentRow);
      currentRow = [];
      field = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      currentRow.push(field.trim());
      if (currentRow.some((c) => c !== '')) rows.push(currentRow);
      currentRow = [];
      field = '';
    } else {
      field += ch;
    }
  }

  currentRow.push(field.trim());
  if (currentRow.some((c) => c !== '')) rows.push(currentRow);

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => stripAccents(h).replace(/\s+/g, '_'));
  return rows.slice(1).map((cols, idx) => {
    const obj = { _rowIndex: idx };
    headers.forEach((h, i) => {
      obj[h] = (cols[i] || '').trim();
    });
    return obj;
  });
}

export function mapCertificateCsvRow(row, baseData, idx = 0) {
  const nombre = row.nombre || row.participante || row.name || baseData.recipientName;
  const rawRole = stripAccents(row.rol || row.role || 'participante');

  let roleBadge = 'PARTICIPACIÓN';
  let roleText = 'PARTICIPANTE';
  if (rawRole.includes('ponent')) {
    roleBadge = 'PONENCIA';
    roleText = 'PONENTE';
  } else if (rawRole.includes('organiz') || rawRole.includes('directiv')) {
    roleBadge = 'ORGANIZACIÓN';
    roleText = 'ORGANIZADOR';
  } else if (rawRole.includes('taller') || rawRole.includes('instruct')) {
    roleBadge = 'TALLERISTA';
    roleText = 'TALLERISTA';
  } else if (row.rol && row.rol.trim()) {
    roleBadge = row.rol.trim().toUpperCase();
    roleText = row.rol.trim().toUpperCase();
  }

  const horas = row.horas || row.carga_horaria || baseData.hoursText;
  const codigo =
    row.codigo_verificacion ||
    row.codigo ||
    `EMBS-UMSA-2027-${String(idx + 1).padStart(4, '0')}`;

  return {
    ...baseData,
    recipientName: nombre,
    roleBadge,
    roleText,
    hoursText: horas,
    verifyCode: codigo,
    verifyUrl: `https://umsa.ieee.org.bo/verificar/${encodeURIComponent(codigo)}`,
  };
}

export function mapBadgeCsvRow(row, baseData, idx = 0) {
  const firstName = row.nombre || row.nombres || baseData.firstName;
  const lastName = row.apellido || row.apellidos || '';
  const rawRole = stripAccents(row.rol || row.role || baseData.role || 'PARTICIPANTE').toUpperCase();

  let role = 'PARTICIPANTE';
  if (rawRole.includes('DIRECTIV')) role = 'DIRECTIVA';
  else if (rawRole.includes('STAFF') || rawRole.includes('VOLUNT') || rawRole.includes('ORGANIZ')) role = 'STAFF';
  else if (rawRole.includes('PONENT') || rawRole.includes('SPEAKER') || rawRole.includes('EXPOS')) role = 'PONENTE';
  else if (rawRole.includes('AUSPIC') || rawRole.includes('SPONS')) role = 'AUSPICIADOR';
  else if (BADGE_ROLES[rawRole]) role = rawRole;

  const affiliation = row.afiliacion || row.carrera || row.institucion || baseData.affiliation;
  const qrUrl = row.qr_url || row.qr || row.url || baseData.qrUrl;
  const prefix = role.slice(0, 3);
  const badgeCode = row.codigo || `${prefix}-2027-${String(idx + 1).padStart(3, '0')}`;

  return {
    ...baseData,
    firstName,
    lastName,
    role,
    affiliation,
    qrUrl,
    showQr: Boolean(qrUrl),
    badgeCode,
  };
}

/**
 * Downloads a UTF-8 with BOM CSV file so Microsoft Excel opens Spanish accents cleanly.
 */
export function downloadCsvSample(filename, content) {
  const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
