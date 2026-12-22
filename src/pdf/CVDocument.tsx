import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import { CVData } from '../types/cv';
import { generateProfileSummary, normalizeName, normalizePhoneDisplay } from '../utils/formatters';
import { translateTaskChip } from '../data/mendozaData';

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10.5,
    lineHeight: 1.4,
    color: '#000000',
    backgroundColor: '#FFFFFF',
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
    borderBottomWidth: 1.5,
    borderBottomColor: '#000000',
    paddingBottom: 10,
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  name: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 4,
  },
  contactLine: {
    fontSize: 10.5,
    marginBottom: 2,
  },
  photo: {
    width: 68,
    height: 68,
    objectFit: 'cover',
    borderRadius: 4,
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: 'Helvetica-Bold',
    borderBottomWidth: 0.75,
    borderBottomColor: '#999999',
    paddingBottom: 2,
    marginBottom: 6,
  },
  expBlock: {
    marginBottom: 8,
  },
  expHeader: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10.5,
  },
  expMeta: {
    fontSize: 10,
    color: '#333333',
    marginBottom: 3,
  },
  bullet: {
    flexDirection: 'row',
    marginBottom: 2,
    paddingLeft: 6,
  },
  bulletDot: {
    width: 10,
    fontSize: 10.5,
  },
  bulletText: {
    flex: 1,
    fontSize: 10.5,
  },
});

interface CVDocumentProps {
  data: CVData;
}

export const CVDocument: React.FC<CVDocumentProps> = ({ data }) => {
  const displayName = normalizeName(data.fullName) || 'Postulante';
  const displayPhone = normalizePhoneDisplay(data.phone);
  const profileSummary = generateProfileSummary(data);

  const hasFormalExp = !data.noFormalExperience && data.experiences.length > 0;

  // Build "Habilidades y Disponibilidad" bullets
  const valueBullets: string[] = [];
  if (data.fullTimeOrRotating === true) {
    valueBullets.push('Disponibilidad horaria full-time y turnos rotativos.');
  }
  if (data.weekendsAvailable === true) {
    valueBullets.push('Disponibilidad para trabajar fines de semana.');
  }
  if (data.hasLicense === true) {
    valueBullets.push(
      data.licenseCategory
        ? `Licencia de conducir vigente (Categoría: ${data.licenseCategory}).`
        : 'Licencia de conducir vigente.'
    );
  }
  if (data.hasMobility === true) {
    valueBullets.push(
      data.mobilityType ? `Movilidad propia (${data.mobilityType}).` : 'Movilidad propia.'
    );
  }
  if (data.hasFoodHandling === true) {
    valueBullets.push('Curso de Manipulación de Alimentos / Libreta Sanitaria.');
  }
  if (data.digitalTools.length > 0) {
    valueBullets.push(`Herramientas digitales: ${data.digitalTools.join(', ')}.`);
  }

  const renderExperienceSection = () => {
    if (!hasFormalExp) return null;
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EXPERIENCIA LABORAL</Text>
        {data.experiences.map((exp) => {
          const period =
            exp.startYear || exp.endYear || exp.isCurrent
              ? `${exp.startYear || '...'} - ${exp.isCurrent ? 'Actualidad' : exp.endYear || '...'}`
              : '';
          const translatedTasks = exp.selectedTasks.map((chip) =>
            translateTaskChip(data.rubro, chip)
          );
          if (exp.extraTask.trim()) {
            translatedTasks.push(exp.extraTask.trim());
          }

          return (
            <View key={exp.id} style={styles.expBlock}>
              <Text style={styles.expHeader}>
                {exp.role || 'Trabajador/a'}
                {exp.place ? ` — ${exp.place}` : ''}
              </Text>
              {period ? <Text style={styles.expMeta}>{period}</Text> : null}
              {translatedTasks.map((task, idx) => (
                <View key={idx} style={styles.bullet}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>{task}</Text>
                </View>
              ))}
            </View>
          );
        })}
      </View>
    );
  };

  const renderValueSection = () => {
    if (valueBullets.length === 0) return null;
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>HABILIDADES Y DISPONIBILIDAD</Text>
        {valueBullets.map((item, idx) => (
          <View key={idx} style={styles.bullet}>
            <Text style={styles.bulletDot}>•</Text>
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderEducationSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>ESTUDIOS Y CAPACITACIONES</Text>
      <View style={styles.bullet}>
        <Text style={styles.bulletDot}>•</Text>
        <Text style={styles.bulletText}>
          Nivel {data.educationLevel} ({data.educationStatus})
        </Text>
      </View>
      {data.courses
        .filter((c) => c.name.trim())
        .map((course) => (
          <View key={course.id} style={styles.bullet}>
            <Text style={styles.bulletDot}>•</Text>
            <Text style={styles.bulletText}>
              {course.name.trim()}
              {course.institution.trim() ? ` — ${course.institution.trim()}` : ''}
            </Text>
          </View>
        ))}
    </View>
  );

  const renderReferenceSection = () => {
    if (!data.reference.name.trim()) return null;
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>REFERENCIAS</Text>
        <Text>
          {data.reference.name.trim()}
          {data.reference.relation.trim() ? ` (${data.reference.relation.trim()})` : ''}
          {data.reference.phone.trim()
            ? ` — Tel: ${normalizePhoneDisplay(data.reference.phone)}`
            : ''}
        </Text>
      </View>
    );
  };

  return (
    <Document title={`CV - ${displayName}`} author={displayName}>
      <Page size="A4" style={styles.page}>
        {/* Encabezado */}
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.name}>{displayName}</Text>
            {data.location ? <Text style={styles.contactLine}>{data.location}</Text> : null}
            {displayPhone ? (
              <Text style={styles.contactLine}>WhatsApp / Tel: {displayPhone}</Text>
            ) : null}
            {data.email.trim() ? (
              <Text style={styles.contactLine}>Email: {data.email.trim()}</Text>
            ) : null}
          </View>
          {data.photoDataUrl ? <Image src={data.photoDataUrl} style={styles.photo} /> : null}
        </View>

        {/* Perfil Profesional */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PERFIL PROFESIONAL</Text>
          <Text>{profileSummary}</Text>
        </View>

        {/* Orden dinámico según tenga o no experiencia formal */}
        {hasFormalExp ? (
          <>
            {renderExperienceSection()}
            {renderEducationSection()}
            {renderValueSection()}
          </>
        ) : (
          <>
            {renderValueSection()}
            {renderEducationSection()}
          </>
        )}

        {renderReferenceSection()}
      </Page>
    </Document>
  );
};
