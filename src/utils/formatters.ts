import { CVData } from '../types/cv';
import { RUBRO_OPTIONS } from '../data/mendozaData';

export function normalizeName(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ''))
    .join(' ');
}

export function normalizePhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return raw.trim();
  // Format common Mendoza 10-digit mobile numbers: 261 555 1234
  if (digits.length === 10 && digits.startsWith('26')) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  return raw.replace(/\s+/g, ' ').trim();
}

export function formatPhoneForWaMe(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('549')) return digits;
  if (digits.startsWith('54')) return `549${digits.slice(2)}`;
  if (digits.startsWith('0')) return `549${digits.slice(1)}`;
  return `549${digits}`;
}

export function buildPdfFilename(fullName: string): string {
  const clean = normalizeName(fullName)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '_');

  return clean ? `CV_${clean}.pdf` : 'CV_Postulante.pdf';
}

export function generateProfileSummary(data: CVData): string {
  const rubroOption = RUBRO_OPTIONS.find((r) => r.id === data.rubro);
  const rubroText =
    data.rubro === 'otros' && data.customRubro.trim()
      ? data.customRubro.trim().toLowerCase()
      : rubroOption?.profileTitle || 'servicios generales';

  const expText = data.noFormalExperience || data.experiences.length === 0
    ? `Persona con gran disposición para aprender y desarrollarse en el área de ${rubroText}, buscando una oportunidad laboral para aportar compromiso desde el primer día.`
    : `Trabajador/a con experiencia práctica en ${rubroText}, acostumbrado/a al ritmo de trabajo diario y al cumplimiento de objetivos.`;

  if (data.strengths.length === 0) {
    return expText;
  }

  const strengthsLower = data.strengths.map((s) => s.toLowerCase());
  let joinedStrengths = '';
  if (strengthsLower.length === 1) {
    joinedStrengths = strengthsLower[0];
  } else if (strengthsLower.length === 2) {
    joinedStrengths = `${strengthsLower[0]} y ${strengthsLower[1]}`;
  } else {
    joinedStrengths = `${strengthsLower.slice(0, -1).join(', ')} y ${strengthsLower[strengthsLower.length - 1]}`;
  }

  return `${expText} Me destaco por ser ${joinedStrengths}.`;
}
