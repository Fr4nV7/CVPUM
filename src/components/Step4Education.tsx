import React from 'react';
import { CVData, Course, EducationLevel, EducationStatus } from '../types/cv';

interface Step4Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

const LEVELS: EducationLevel[] = ['Primario', 'Secundario', 'Terciario', 'Universitario'];
const STATUSES: EducationStatus[] = ['Completo', 'En curso', 'Incompleto'];

export const Step4Education: React.FC<Step4Props> = ({ data, onChange }) => {
  const addCourse = () => {
    const newCourse: Course = {
      id: String(Date.now()),
      name: '',
      institution: '',
    };
    onChange({ courses: [...data.courses, newCourse] });
  };

  const updateCourse = (id: string, patch: Partial<Course>) => {
    onChange({
      courses: data.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    });
  };

  const removeCourse = (id: string) => {
    onChange({
      courses: data.courses.filter((c) => c.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-bold mb-2">Nivel educativo alcanzado:</p>
        <div className="grid grid-cols-2 gap-2">
          {LEVELS.map((level) => {
            const selected = data.educationLevel === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => onChange({ educationLevel: level })}
                className={`min-h-[52px] px-3 py-2 font-bold border-2 border-black rounded-lg ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {level}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="font-bold mb-2">Estado:</p>
        <div className="grid grid-cols-3 gap-2">
          {STATUSES.map((status) => {
            const selected = data.educationStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => onChange({ educationStatus: status })}
                className={`min-h-[52px] px-2 py-2 font-bold border-2 border-black rounded-lg ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {status}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 pt-2 border-t-2 border-black">
        <div>
          <h2 className="font-extrabold text-lg">Cursos de oficios o capacitaciones (opcional)</h2>
          <p className="text-base">Ej: CCT, talleres municipales, cursos cortos.</p>
        </div>

        {data.courses.map((course, idx) => (
          <div key={course.id} className="border-2 border-black rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold">Curso #{idx + 1}</span>
              <button
                type="button"
                onClick={() => removeCourse(course.id)}
                className="px-3 py-1 border-2 border-black rounded-lg font-bold text-base"
              >
                Quitar
              </button>
            </div>
            <div>
              <label className="block font-bold mb-1">Nombre del curso</label>
              <input
                type="text"
                value={course.name}
                onChange={(e) => updateCourse(course.id, { name: e.target.value })}
                placeholder="Ej: Electricidad domiciliaria"
                className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Institución o lugar</label>
              <input
                type="text"
                value={course.institution}
                onChange={(e) => updateCourse(course.id, { institution: e.target.value })}
                placeholder="Ej: CCT N° 6-001 / Municipalidad"
                className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addCourse}
          className="w-full min-h-[56px] px-4 py-3 border-2 border-black bg-white text-black font-extrabold rounded-lg active:bg-neutral-200"
        >
          + Agregar un curso o taller
        </button>
      </div>
    </div>
  );
};
