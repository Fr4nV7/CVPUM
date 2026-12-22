import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import { CVData } from '../types/cv';
import { generateProfileSummary, normalizeName, normalizePhoneDisplay } from '../utils/formatters';
import { translateTaskChip } from '../data/mendozaData';

const ACCENT = '#1E3A5F';
const ACCENT_LIGHT = '#EFF6FF';
const ACCENT_BORDER = '#BFDBFE';
const INK = '#0F172A';
const BODY = '#1E293B';
const MUTED = '#475569';
const SUBTLE = '#64748B';
const RULE = '#CBD5E1';
const SURFACE = '#F8FAFC';
const TAG_BG = '#F1F5F9';

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: BODY,
    backgroundColor: '#FFFFFF',
    paddingTop: 36,
    paddingBottom: 40,
    paddingHorizontal: 44,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 6,
    backgroundColor: ACCENT,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    marginBottom: 18,
    borderBottomWidth: 1.5,
    borderBottomColor: ACCENT,
  },
  headerText: { flex: 1, paddingRight: 16 },
  name: {
    fontSize: 22,
    lineHeight: 1.2,
    fontFamily: 'Helvetica-Bold',
    color: INK,
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  rubroSubtitle: {
    fontSize: 10,
    lineHeight: 1.3,
    fontFamily: 'Helvetica-Bold',
    color: ACCENT,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  contactItem: {
    fontSize: 9.5,
    lineHeight: 1.4,
    color: MUTED,
    marginRight: 12,
    marginBottom: 2,
  },
  contactStrong: {
    fontFamily: 'Helvetica-Bold',
    color: INK,
  },
  photo: {
    width: 82,
    height: 82,
    objectFit: 'cover',
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: RULE,
  },
  section: { marginBottom: 18 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: RULE,
    paddingBottom: 5,
    marginBottom: 10,
  },
  sectionAccentDot: {
    width: 4,
    height: 11,
    backgroundColor: ACCENT,
    borderRadius: 1,
    marginRight: 7,
  },
  sectionTitle: {
    fontSize: 11,
    lineHeight: 1.2,
    fontFamily: 'Helvetica-Bold',
    color: ACCENT,
    letterSpacing: 0.9,
  },
  profileBox: {
    backgroundColor: SURFACE,
    borderLeftWidth: 3,
    borderLeftColor: ACCENT,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 3,
  },
  paragraph: {
    textAlign: 'left',
    color: BODY,
    fontSize: 10,
    lineHeight: 1.55,
  },
  expBlock: {
    marginBottom: 13,
    paddingLeft: 10,
    borderLeftWidth: 1.5,
    borderLeftColor: '#E2E8F0',
  },
  expTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  expRole: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10.5,
    lineHeight: 1.3,
    color: INK,
    flex: 1,
    paddingRight: 8,
  },
  expPeriodBadge: {
    backgroundColor: TAG_BG,
    color: MUTED,
    fontSize: 8.5,
    lineHeight: 1.2,
    fontFamily: 'Helvetica-Bold',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 3,
  },
  expPlace: {
    color: MUTED,
    fontSize: 9.5,
    lineHeight: 1.35,
    marginBottom: 5,
  },
  bullet: { flexDirection: 'row', marginBottom: 4, paddingLeft: 2 },
  bulletDot: { width: 12, lineHeight: 1.5, color: ACCENT, fontFamily: 'Helvetica-Bold' },
  bulletText: { flex: 1, lineHeight: 1.5, color: BODY },
  bulletLabel: { fontFamily: 'Helvetica-Bold', color: INK },
  chipsGroupLabel: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: SUBTLE,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
    marginTop: 2,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginBottom: 7,
  },
  chipPrimary: {
    backgroundColor: ACCENT_LIGHT,
    borderWidth: 0.75,
    borderColor: ACCENT_BORDER,
    color: ACCENT,
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
  },
  chipNeutral: {
    backgroundColor: TAG_BG,
    borderWidth: 0.75,
    borderColor: '#E2E8F0',
    color: BODY,
    fontSize: 9,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
  },
  refCard: {
    backgroundColor: SURFACE,
    borderWidth: 0.75,
    borderColor: '#E2E8F0',
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  refRow: { fontSize: 10, color: BODY },
  footer: {
    position: 'absolute',
    bottom: 16,
    left: 42,
    right: 42,
    textAlign: 'right',
    fontSize: 8.5,
    color: SUBTLE,
  },
});

const Bullet: React.FC<{ label?: string; text: string }> = ({ label, text }) => (
  <View style={styles.bullet} wrap={false}>
    <Text style={styles.bulletDot}>•</Text>
    <Text style={styles.bulletText}>
      {label ? <Text style={styles.bulletLabel}>{label}: </Text> : null}
      {text}
    </Text>
  </View>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader} minPresenceAhead={40}>
      <View style={styles.sectionAccentDot} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {children}
  </View>
);

export const CVDocument: React.FC<{ data: CVData }> = ({ data }) => {
  const displayName = normalizeName(data.fullName) || 'Postulante';
  const displayPhone = normalizePhoneDisplay(data.phone);
  const hasFormalExp = !data.noFormalExperience && data.experiences.length > 0;

  const availability: string[] = [];
  if (data.fullTimeOrRotating === true) availability.push('Disponibilidad full-time y turnos rotativos');
  if (data.weekendsAvailable === true) availability.push('Disponibilidad los fines de semana');
  if (data.immediateStart === true) availability.push('Disponibilidad de incorporación inmediata');
  if (data.canTravel === true) availability.push('Disponibilidad para trasladarse / trabajar en otras zonas');

  const extras: string[] = [];
  if (data.hasLicense === true)
    extras.push(
      data.licenseCategory
        ? `Carnet de conducir (categoría ${data.licenseCategory})`
        : 'Carnet de conducir'
    );
  if (data.hasMobility === true)
    extras.push(data.mobilityType ? `Movilidad propia (${data.mobilityType})` : 'Movilidad propia');
  if (data.hasFoodHandling === true) extras.push('Manipulación de alimentos / Libreta sanitaria');

  const skillsBlock = () => {
    const hasAny =
      data.strengths.length > 0 ||
      data.digitalTools.length > 0 ||
      availability.length > 0 ||
      extras.length > 0;
    if (!hasAny) return null;
    return (
      <Section title="HABILIDADES Y DISPONIBILIDAD">
        {data.strengths.length > 0 && (
          <View wrap={false}>
            <Text style={styles.chipsGroupLabel}>Fortalezas</Text>
            <View style={styles.chipsRow}>
              {data.strengths.map((s) => (
                <Text key={s} style={styles.chipPrimary}>
                  {s}
                </Text>
              ))}
            </View>
          </View>
        )}
        {data.digitalTools.length > 0 && (
          <View wrap={false}>
            <Text style={styles.chipsGroupLabel}>Herramientas digitales</Text>
            <View style={styles.chipsRow}>
              {data.digitalTools.map((tool) => (
                <Text key={tool} style={styles.chipNeutral}>
                  {tool}
                </Text>
              ))}
            </View>
          </View>
        )}
        {availability.map((a) => (
          <Bullet key={a} text={a} />
        ))}
        {extras.map((a) => (
          <Bullet key={a} text={a} />
        ))}
      </Section>
    );
  };

  const experienceBlock = () => {
    if (!hasFormalExp) return null;
    return (
      <Section title="EXPERIENCIA LABORAL">
        {data.experiences.map((exp) => {
          const startStr = [exp.startMonth?.trim(), exp.startYear.trim()].filter(Boolean).join(' ');
          const endStr = exp.isCurrent
            ? 'Actualidad'
            : [exp.endMonth?.trim(), exp.endYear.trim()].filter(Boolean).join(' ');
          const period = startStr || endStr ? `${startStr || '—'} - ${endStr || '—'}` : '';
          const tasks = exp.selectedTasks.map((c) => translateTaskChip(data.rubro, c));
          if (exp.extraTask.trim()) tasks.push(exp.extraTask.trim());
          return (
            <View key={exp.id} style={styles.expBlock}>
              <View style={styles.expTop} wrap={false}>
                <Text style={styles.expRole}>{exp.role.trim() || 'Trabajador/a'}</Text>
                {period ? <Text style={styles.expPeriodBadge}>{period}</Text> : null}
              </View>
              {exp.place.trim() ? <Text style={styles.expPlace}>{exp.place.trim()}</Text> : null}
              {tasks.map((t, i) => (
                <Bullet key={i} text={t} />
              ))}
            </View>
          );
        })}
      </Section>
    );
  };

  const educationBlock = () => {
    const eduDetails = [
      `${data.educationLevel} — ${data.educationStatus}`,
      data.educationInstitution?.trim(),
      data.educationYear?.trim() ? `(${data.educationYear.trim()})` : '',
    ]
      .filter(Boolean)
      .join(' ');
    const validLangs = (data.languages || []).filter((l) => l.language.trim());

    return (
      <Section title="ESTUDIOS Y CAPACITACIONES">
        <Bullet text={eduDetails} />
        {data.courses
          .filter((c) => c.name.trim())
          .map((c) => (
            <Bullet
              key={c.id}
              text={`${c.name.trim()}${c.institution.trim() ? ` — ${c.institution.trim()}` : ''}`}
            />
          ))}
        {validLangs.length > 0 && (
          <Bullet
            label="Idiomas"
            text={validLangs
              .map((l) => `${l.language.trim()}${l.level.trim() ? ` (${l.level.trim()})` : ''}`)
              .join(', ')}
          />
        )}
      </Section>
    );
  };

  const referenceBlock = () => {
    const validRefs = data.references.filter((r) => r.name.trim());
    if (validRefs.length === 0) return null;
    return (
      <Section title="REFERENCIAS">
        {validRefs.map((r) => (
          <View key={r.id} style={[styles.refCard, { marginBottom: 6 }]} wrap={false}>
            <Text style={styles.refRow}>
              <Text style={styles.bulletLabel}>{r.name.trim()}</Text>
              {r.relation.trim() ? ` (${r.relation.trim()})` : ''}
              {r.phone.trim() ? ` — Tel: ${normalizePhoneDisplay(r.phone)}` : ''}
            </Text>
          </View>
        ))}
      </Section>
    );
  };

  return (
    <Document title={`CV - ${displayName}`} author={displayName} language="es-AR">
      <Page size="A4" style={styles.page}>
        <View style={styles.topBar} fixed />

        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.name}>{displayName}</Text>
            {data.targetRole?.trim() ? (
              <Text style={styles.rubroSubtitle}>{data.targetRole.trim()}</Text>
            ) : data.rubro ? (
              <Text style={styles.rubroSubtitle}>{data.rubro}</Text>
            ) : null}
            <View style={styles.contactGrid}>
              {displayPhone ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>WhatsApp: </Text>
                  {displayPhone}
                </Text>
              ) : null}
              {data.email.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Email: </Text>
                  {data.email.trim()}
                </Text>
              ) : null}
              {data.location ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Localidad: </Text>
                  {data.location}
                </Text>
              ) : null}
              {data.ageOrBirth?.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Edad: </Text>
                  {data.ageOrBirth.trim()}
                </Text>
              ) : null}
              {data.dniOrCuil?.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>DNI/CUIL: </Text>
                  {data.dniOrCuil.trim()}
                </Text>
              ) : null}
              {data.linkedinOrPortfolio?.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Perfil: </Text>
                  {data.linkedinOrPortfolio.trim()}
                </Text>
              ) : null}
            </View>
          </View>
          {data.photoDataUrl ? <Image src={data.photoDataUrl} style={styles.photo} /> : null}
        </View>

        <Section title="PERFIL PROFESIONAL">
          <View style={styles.profileBox}>
            <Text style={styles.paragraph}>
              {data.customProfile?.trim() || generateProfileSummary(data)}
            </Text>
          </View>
        </Section>

        {hasFormalExp ? (
          <>
            {experienceBlock()}
            {skillsBlock()}
            {educationBlock()}
          </>
        ) : (
          <>
            {skillsBlock()}
            {educationBlock()}
          </>
        )}

        {referenceBlock()}

        <Text
          style={styles.footer}
          fixed
          render={({ pageNumber, totalPages }) =>
            totalPages > 1 ? `Página ${pageNumber} de ${totalPages}` : ''
          }
        />
      </Page>
    </Document>
  );
};
