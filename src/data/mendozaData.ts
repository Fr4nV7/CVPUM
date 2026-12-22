import { RubroId } from '../types/cv';

export const MENDOZA_LOCATIONS: string[] = [
  'Ciudad de Mendoza',
  'Godoy Cruz, Mendoza',
  'Guaymallén, Mendoza',
  'Las Heras, Mendoza',
  'Luján de Cuyo, Mendoza',
  'Maipú, Mendoza',
  'San Martín, Mendoza',
  'Rivadavia, Mendoza',
  'Junín, Mendoza',
  'Santa Rosa, Mendoza',
  'La Paz, Mendoza',
  'Lavalle, Mendoza',
  'Tunuyán, Mendoza',
  'Tupungato, Mendoza',
  'San Carlos, Mendoza',
  'San Rafael, Mendoza',
  'General Alvear, Mendoza',
  'Malargüe, Mendoza',
];

export interface RubroOption {
  id: RubroId;
  label: string;
  profileTitle: string;
}

export const RUBRO_OPTIONS: RubroOption[] = [
  { id: 'comercio', label: 'Atención al público / Comercio', profileTitle: 'atención al público y comercio' },
  { id: 'gastronomia', label: 'Gastronomía / Cocina', profileTitle: 'gastronomía y cocina' },
  { id: 'construccion', label: 'Albañilería / Construcción', profileTitle: 'albañilería y construcción' },
  { id: 'limpieza', label: 'Limpieza / Mantenimiento', profileTitle: 'limpieza y mantenimiento' },
  { id: 'reparto', label: 'Reparto / Logística', profileTitle: 'reparto y logística' },
  { id: 'rural', label: 'Cosecha / Trabajo Rural', profileTitle: 'cosecha y trabajo rural' },
  { id: 'cuidado', label: 'Cuidado de personas', profileTitle: 'cuidado de personas' },
  { id: 'otros', label: 'Otros', profileTitle: 'servicios generales' },
];

export const STRENGTH_OPTIONS: string[] = [
  'Puntual',
  'Trabajo en equipo',
  'Rápido aprendizaje',
  'Trato cordial',
  'Responsable',
  'Buena presencia',
  'Organizado/a',
  'Ganas de progresar',
];

export const DIGITAL_TOOLS_OPTIONS: string[] = [
  'WhatsApp Business',
  'Mercado Pago',
  'Excel básico',
  'Caja registradora',
  'Manejo de redes',
];

export interface TaskChip {
  chip: string;
  formal: string;
}

export const TASK_TRANSLATIONS: Record<RubroId, TaskChip[]> = {
  comercio: [
    {
      chip: 'Cobraba en caja',
      formal: 'Manejo de caja, cobros en efectivo y medios de pago digitales.',
    },
    {
      chip: 'Atendía gente',
      formal: 'Atención al cliente y asesoramiento en mostrador.',
    },
    {
      chip: 'Ordenaba mercadería',
      formal: 'Reposición de mercadería, control de stock y orden del salón.',
    },
    {
      chip: 'Limpiaba el local',
      formal: 'Mantenimiento general, higiene y orden del espacio de trabajo.',
    },
    {
      chip: 'Tomaba pedidos por WhatsApp',
      formal: 'Gestión de pedidos, consultas y ventas por canales digitales.',
    },
  ],
  gastronomia: [
    {
      chip: 'Ayudaba en la cocina',
      formal: 'Asistencia en cocina, preparación de ingredientes y mise en place.',
    },
    {
      chip: 'Lavaba platos',
      formal: 'Bacha, limpieza de utensilios y desinfección de áreas de cocina.',
    },
    {
      chip: 'Atendía mesas',
      formal: 'Atención de salón, toma de comandas y servicio al cliente.',
    },
    {
      chip: 'Preparaba comidas rápidas',
      formal: 'Elaboración de minutas, despacho ágil y control de calidad.',
    },
    {
      chip: 'Limpiaba la cocina',
      formal: 'Cumplimiento de normas de higiene, bromatología y orden.',
    },
  ],
  construccion: [
    {
      chip: 'Ayudante de albañil',
      formal: 'Asistencia en obra, preparación de mezclas y traslado de materiales.',
    },
    {
      chip: 'Pintura y arreglos',
      formal: 'Trabajos de pintura, terminaciones y mantenimiento edilicio.',
    },
    {
      chip: 'Levantaba paredes / revoque',
      formal: 'Tareas de albañilería general, mampostería y revoques.',
    },
    {
      chip: 'Cuidaba herramientas',
      formal: 'Control, limpieza y resguardo de herramientas e insumos de obra.',
    },
    {
      chip: 'Plomería o electricidad básica',
      formal: 'Instalaciones y reparaciones básicas de mantenimiento.',
    },
  ],
  limpieza: [
    {
      chip: 'Limpieza de casas u oficinas',
      formal: 'Limpieza integral, desinfección y orden de ambientes.',
    },
    {
      chip: 'Mantenimiento de parques o patios',
      formal: 'Cuidado de espacios verdes, corte de césped y limpieza exterior.',
    },
    {
      chip: 'Lavado y planchado',
      formal: 'Cuidado de indumentaria, lavado y organización textil.',
    },
    {
      chip: 'Control de productos',
      formal: 'Uso responsable de insumos de limpieza y control de stock.',
    },
  ],
  reparto: [
    {
      chip: 'Entregaba pedidos',
      formal: 'Reparto y entrega puntual de pedidos a domicilio en tiempo y forma.',
    },
    {
      chip: 'Cargaba y descargaba',
      formal: 'Carga, descarga y acomodamiento seguro de mercadería.',
    },
    {
      chip: 'Cobraba entregas',
      formal: 'Cobranza en destino, rendición de valores y trato con clientes.',
    },
    {
      chip: 'Conozco las calles de Mendoza',
      formal: 'Amplio conocimiento de recorridos y zonas del Gran Mendoza.',
    },
  ],
  rural: [
    {
      chip: 'Cosecha de uva / fruta',
      formal: 'Cosecha manual, selección y cuidado de la producción.',
    },
    {
      chip: 'Poda y atado',
      formal: 'Tareas culturales de viñedo y frutales: poda, atado y desbrote.',
    },
    {
      chip: 'Embalaje y empaque',
      formal: 'Clasificación, embalaje y preparación de cajones para despacho.',
    },
    {
      chip: 'Riego y mantenimiento',
      formal: 'Control de riego, limpieza de acequias y mantenimiento de finca.',
    },
  ],
  cuidado: [
    {
      chip: 'Cuidado de niños',
      formal: 'Acompañamiento, cuidado y recreación de niños con responsabilidad.',
    },
    {
      chip: 'Cuidado de adultos mayores',
      formal: 'Asistencia diaria, acompañamiento y apoyo a adultos mayores.',
    },
    {
      chip: 'Preparaba comidas',
      formal: 'Preparación de alimentos y asistencia en tareas del hogar.',
    },
    {
      chip: 'Acompañaba a turnos médicos',
      formal: 'Organización de horarios, medicación y acompañamiento a trámites.',
    },
  ],
  otros: [
    {
      chip: 'Atendía clientes',
      formal: 'Atención cordial al público y resolución de consultas.',
    },
    {
      chip: 'Trabajos varios / changas',
      formal: 'Realización de tareas operativas generales con rápida adaptación.',
    },
    {
      chip: 'Carga y orden',
      formal: 'Organización de materiales, carga y mantenimiento del orden.',
    },
    {
      chip: 'Manejo de dinero',
      formal: 'Cobros, manejo responsable de efectivo y rendición diaria.',
    },
  ],
};

export function translateTaskChip(rubro: RubroId, chipText: string): string {
  const list = TASK_TRANSLATIONS[rubro] || TASK_TRANSLATIONS.otros;
  const found = list.find((item) => item.chip === chipText);
  return found ? found.formal : chipText;
}
