import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import { CVData } from '../types/cv';
import { generateProfileSummary, normalizeName, normalizePhoneDisplay } from '../utils/formatters';
import { translateTaskChip } from '../data/mendozaData';

const INK = '#000000';
const MUTED = '#404040';
const RULE = '#9A9A9A';

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10.5,
    lineHeight: 1.45,
    color: INK,
    backgroundColor: '#FFFFFF',
    paddingTop: 42,
    paddingBottom: 42,
    paddingHorizontal: 46,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 14,
    marginBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: INK,
  },
  headerText: { flex: 1, paddingRight: 16 },
  name: { fontSize: 24, fontFamily: 'Helvetica-Bold', marginBottom: 6, letterSpacing: 0.3 },
  contactLine: { fontSize: 10.5, color: MUTED, marginBottom: 2 },
  contactStrong: { fontFamily: 'Helvetica-Bold', color: INK },
  photo: {
    width: 84,
    height: 84,
    objectFit: 'cover',
    borderWidth: 1,
    borderColor: RULE,
  },
  section: { marginBottom: 14 },
  sectionTitle: {
    fontSize: 13,
    fontFamily: 'Helvetica-Bold',
    borderBottomWidth: 0.75,
    borderBottomColor: RULE,
    paddingBottom: 3,
    marginBottom: 7,
    letterSpacing: 0.6,
  },
  paragraph: { textAlign: 'left' },
  expBlock: { marginBottom: 9 },
  expTop: { flexDirection: 'row', justifyContent: 'space-between' },
  expRole: { fontFamily: 'Helvetica-Bold', flex: 1, paddingRight: 8 },
  expPeriod: { color: MUTED, fontSize: 10 },
  expPlace: { color: MUTED, marginBottom: 3 },
  bullet: { flexDirection: 'row', marginBottom: 2.5, paddingLeft: 4 },
  bulletDot: { width: 12 },
  bulletText: { flex: 1 },
  bulletLabel: { fontFamily: 'Helvetica-Bold' },
  refRow: { marginBottom: 3 },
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
    <Text style={styles.sectionTitle} minPresenceAhead={40}>
      {title}
    </Text>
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
        {data.strengths.map((s) => (
          <Bullet key={s} text={s} />
        ))}
        {data.digitalTools.length > 0 && (
          <Bullet label="Herramientas digitales" text={data.digitalTools.join(', ')} />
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
          const period =
            exp.startYear || exp.endYear || exp.isCurrent
              ? `${exp.startYear || '—'} - ${exp.isCurrent ? 'Actualidad' : exp.endYear || '—'}`
              : '';
          const tasks = exp.selectedTasks.map((c) => translateTaskChip(data.rubro, c));
          if (exp.extraTask.trim()) tasks.push(exp.extraTask.trim());
          return (
            <View key={exp.id} style={styles.expBlock}>
              <View style={styles.expTop} wrap={false}>
                <Text style={styles.expRole}>{exp.role.trim() || 'Trabajador/a'}</Text>
                {period ? <Text style={styles.expPeriod}>{period}</Text> : null}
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

  const educationBlock = () => (
    <Section title="ESTUDIOS Y CAPACITACIONES">
      <Bullet text={`${data.educationLevel} — ${data.educationStatus}`} />
      {data.courses
        .filter((c) => c.name.trim())
        .map((c) => (
          <Bullet
            key={c.id}
            text={`${c.name.trim()}${c.institution.trim() ? ` — ${c.institution.trim()}` : ''}`}
          />
        ))}
    </Section>
  );

  const referenceBlock = () => {
    if (!data.reference.name.trim()) return null;
    const r = data.reference;
    return (
      <Section title="REFERENCIAS">
        <Text style={styles.refRow}>
          <Text style={styles.bulletLabel}>{r.name.trim()}</Text>
          {r.relation.trim() ? ` (${r.relation.trim()})` : ''}
          {r.phone.trim() ? ` — Tel: ${normalizePhoneDisplay(r.phone)}` : ''}
        </Text>
      </Section>
    );
  };

  return (
    <Document title={`CV - ${displayName}`} author={displayName} language="es-AR">
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.name}>{displayName}</Text>
            {displayPhone ? (
              <Text style={styles.contactLine}>
                <Text style={styles.contactStrong}>WhatsApp: </Text>
                {displayPhone}
              </Text>
            ) : null}
            {data.email.trim() ? (
              <Text style={styles.contactLine}>
                <Text style={styles.contactStrong}>Email: </Text>
                {data.email.trim()}
              </Text>
            ) : null}
            {data.location ? (
              <Text style={styles.contactLine}>
                <Text style={styles.contactStrong}>Localidad: </Text>
                {data.location}
              </Text>
            ) : null}
          </View>
          {data.photoDataUrl ? <Image src={data.photoDataUrl} style={styles.photo} /> : null}
        </View>

        <Section title="PERFIL PROFESIONAL">
          <Text style={styles.paragraph}>{generateProfileSummary(data)}</Text>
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
      </Page>
    </Document>
  );
};
