export type RubroId =
  | 'comercio'
  | 'gastronomia'
  | 'construccion'
  | 'limpieza'
  | 'reparto'
  | 'rural'
  | 'cuidado'
  | 'otros';

export type EducationLevel = 'Primario' | 'Secundario' | 'Terciario' | 'Universitario';
export type EducationStatus = 'Completo' | 'En curso' | 'Incompleto';
export type LicenseCategory = 'Moto' | 'Auto' | 'Profesional';
export type MobilityType = 'Bici' | 'Moto' | 'Auto';

export interface WorkExperience {
  id: string;
  role: string;
  place: string;
  startYear: string;
  endYear: string;
  isCurrent: boolean;
  selectedTasks: string[];
  extraTask: string;
}

export interface Course {
  id: string;
  name: string;
  institution: string;
}

export interface Reference {
  name: string;
  relation: string;
  phone: string;
}

export interface CVData {
  // Paso 1: Datos Personales y Foto
  fullName: string;
  phone: string;
  location: string;
  email: string;
  photoDataUrl: string;

  // Paso 2: Rubro y Perfil
  rubro: RubroId;
  customRubro: string;
  strengths: string[];

  // Paso 3: Experiencia Laboral
  noFormalExperience: boolean;
  experiences: WorkExperience[];

  // Paso 4: Estudios y Capacitaciones
  educationLevel: EducationLevel;
  educationStatus: EducationStatus;
  courses: Course[];

  // Paso 5: Rescate de Valor Oculto
  fullTimeOrRotating: boolean | null;
  weekendsAvailable: boolean | null;
  hasLicense: boolean | null;
  licenseCategory: LicenseCategory | '';
  hasMobility: boolean | null;
  mobilityType: MobilityType | '';
  hasFoodHandling: boolean | null;
  digitalTools: string[];
  reference: Reference;
}

export const INITIAL_CV_DATA: CVData = {
  fullName: '',
  phone: '',
  location: 'Godoy Cruz, Mendoza',
  email: '',
  photoDataUrl: '',
  rubro: 'comercio',
  customRubro: '',
  strengths: [],
  noFormalExperience: false,
  experiences: [],
  educationLevel: 'Secundario',
  educationStatus: 'Completo',
  courses: [],
  fullTimeOrRotating: null,
  weekendsAvailable: null,
  hasLicense: null,
  licenseCategory: '',
  hasMobility: null,
  mobilityType: '',
  hasFoodHandling: null,
  digitalTools: [],
  reference: {
    name: '',
    relation: '',
    phone: '',
  },
};
