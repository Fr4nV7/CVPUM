import React from 'react';
import { CVData, LicenseCategory, MobilityType } from '../types/cv';
import { DIGITAL_TOOLS_OPTIONS } from '../data/mendozaData';
import { normalizePhoneDisplay } from '../utils/formatters';

interface Step5Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

interface YesNoProps {
  question: string;
  value: boolean | null;
  onSelect: (val: boolean) => void;
}

const YesNoQuestion: React.FC<YesNoProps> = ({ question, value, onSelect }) => (
  <div className="border-2 border-black rounded-lg p-4">
    <p className="font-bold mb-3">{question}</p>
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => onSelect(true)}
        className={`min-h-[52px] font-extrabold border-2 border-black rounded-lg ${
          value === true ? 'bg-black text-white' : 'bg-white text-black'
        }`}
      >
        {value === true ? '✓ ' : ''}Sí
      </button>
      <button
        type="button"
        onClick={() => onSelect(false)}
        className={`min-h-[52px] font-extrabold border-2 border-black rounded-lg ${
          value === false ? 'bg-black text-white' : 'bg-white text-black'
        }`}
      >
        {value === false ? '✓ ' : ''}No
      </button>
    </div>
  </div>
);

export const Step5ValueRescue: React.FC<Step5Props> = ({ data, onChange }) => {
  const toggleDigitalTool = (tool: string) => {
    const exists = data.digitalTools.includes(tool);
    onChange({
      digitalTools: exists
        ? data.digitalTools.filter((t) => t !== tool)
        : [...data.digitalTools, tool],
    });
  };

  return (
    <div className="space-y-4">
      <YesNoQuestion
        question="¿Tenés disponibilidad horaria full-time o turnos rotativos?"
        value={data.fullTimeOrRotating}
        onSelect={(val) => onChange({ fullTimeOrRotating: val })}
      />

      <YesNoQuestion
        question="¿Tenés disponibilidad los fines de semana?"
        value={data.weekendsAvailable}
        onSelect={(val) => onChange({ weekendsAvailable: val })}
      />

      <div className="space-y-2">
        <YesNoQuestion
          question="¿Tenés carnet de conducir?"
          value={data.hasLicense}
          onSelect={(val) =>
            onChange({ hasLicense: val, licenseCategory: val ? data.licenseCategory : '' })
          }
        />
        {data.hasLicense === true && (
          <div className="border-2 border-black rounded-lg p-4">
            <p className="font-bold mb-2">Categoría del carnet:</p>
            <div className="grid grid-cols-3 gap-2">
              {(['Moto', 'Auto', 'Profesional'] as LicenseCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onChange({ licenseCategory: cat })}
                  className={`min-h-[48px] font-bold border-2 border-black rounded-lg ${
                    data.licenseCategory === cat ? 'bg-black text-white' : 'bg-white text-black'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <YesNoQuestion
          question="¿Tenés movilidad propia?"
          value={data.hasMobility}
          onSelect={(val) =>
            onChange({ hasMobility: val, mobilityType: val ? data.mobilityType : '' })
          }
        />
        {data.hasMobility === true && (
          <div className="border-2 border-black rounded-lg p-4">
            <p className="font-bold mb-2">¿Qué movilidad tenés?</p>
            <div className="grid grid-cols-3 gap-2">
              {(['Bici', 'Moto', 'Auto'] as MobilityType[]).map((mob) => (
                <button
                  key={mob}
                  type="button"
                  onClick={() => onChange({ mobilityType: mob })}
                  className={`min-h-[48px] font-bold border-2 border-black rounded-lg ${
                    data.mobilityType === mob ? 'bg-black text-white' : 'bg-white text-black'
                  }`}
                >
                  {mob}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <YesNoQuestion
        question="¿Tenés curso de Manipulación de Alimentos o Libreta Sanitaria?"
        value={data.hasFoodHandling}
        onSelect={(val) => onChange({ hasFoodHandling: val })}
      />

      <div className="border-2 border-black rounded-lg p-4">
        <p className="font-bold mb-2">¿Usás herramientas digitales? (opcional)</p>
        <div className="flex flex-wrap gap-2">
          {DIGITAL_TOOLS_OPTIONS.map((tool) => {
            const selected = data.digitalTools.includes(tool);
            return (
              <button
                key={tool}
                type="button"
                onClick={() => toggleDigitalTool(tool)}
                className={`min-h-[48px] px-3 py-2 font-bold border-2 border-black rounded-lg ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {tool}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-2 border-black rounded-lg p-4 space-y-3">
        <p className="font-extrabold">Referencia comprobable (opcional)</p>
        <p className="text-sm">Alguien que pueda recomendar tu trabajo (ex encargado, cliente).</p>
        <div>
          <label className="block font-bold mb-1">Nombre</label>
          <input
            type="text"
            value={data.reference.name}
            onChange={(e) =>
              onChange({ reference: { ...data.reference, name: e.target.value } })
            }
            placeholder="Ej: Marta Gómez"
            className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
          />
        </div>
        <div>
          <label className="block font-bold mb-1">Relación</label>
          <input
            type="text"
            value={data.reference.relation}
            onChange={(e) =>
              onChange({ reference: { ...data.reference, relation: e.target.value } })
            }
            placeholder="Ej: Ex encargada / Clienta"
            className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
          />
        </div>
        <div>
          <label className="block font-bold mb-1">Teléfono</label>
          <input
            type="tel"
            inputMode="tel"
            value={data.reference.phone}
            onChange={(e) =>
              onChange({ reference: { ...data.reference, phone: e.target.value } })
            }
            onBlur={() =>
              onChange({
                reference: {
                  ...data.reference,
                  phone: normalizePhoneDisplay(data.reference.phone),
                },
              })
            }
            placeholder="Ej: 261 444 5678"
            className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
          />
        </div>
      </div>
    </div>
  );
};
