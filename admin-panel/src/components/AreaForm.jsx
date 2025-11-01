import { useEffect, useState } from 'react';

const initial = {
  name: '',
  head: '',
  employees: 0,
  edicion: '',           // turno/edición
  tiempoEsperado: 0,     // horas
  machinesTotal: 0,      // maquinaria total
  machinesActive: 0,     // maquinaria en operación
  description: '',
  color: '#5b74ff',
};

export default function AreaForm({ onSubmit, onCancel, defaultValue }) {
  const [form, setForm] = useState(defaultValue || initial);
  const [errors, setErrors] = useState({});

  // Sincroniza cuando pasas de crear -> editar y viceversa
  useEffect(() => { setForm(defaultValue || initial); setErrors({}); }, [defaultValue]);

  const handle = (e) => {
    const { name, value } = e.target;
    const numeric = ['employees', 'tiempoEsperado', 'machinesTotal', 'machinesActive'];
    setForm(f => ({ ...f, [name]: numeric.includes(name) ? Number(value) : value }));
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Nombre requerido';
    if (form.employees < 0) err.employees = 'No puede ser negativo';
    if (form.tiempoEsperado < 0) err.tiempoEsperado = 'Debe ser 0 o mayor';
    if (form.machinesTotal < 0) err.machinesTotal = 'No puede ser negativo';
    if (form.machinesActive < 0) err.machinesActive = 'No puede ser negativo';
    if (form.machinesActive > form.machinesTotal) err.machinesActive = 'En operación no puede exceder al total';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit?.(form);
    // Si es creación, resetea el formulario después de guardar
    if (!defaultValue) setForm(initial);
  };

  return (
    <form onSubmit={submit}>
      <div className="grid cols-2">
        <div>
          <label className="label">Nombre del área</label>
          <input
            name="name"
            value={form.name}
            onChange={handle}
            className="input"
            placeholder="Ej. Operaciones"
          />
          {errors.name && (
            <div className="mt-1" style={{ color: '#dc2626', fontSize: 12 }}>
              {errors.name}
            </div>
          )}
        </div>
        <div>
          <label className="label">Responsable</label>
          <input
            name="head"
            value={form.head}
            onChange={handle}
            className="input"
            placeholder="Ej. Ana López"
          />
        </div>

        <div>
          <label className="label">Total de empleados</label>
          <input
            type="number"
            name="employees"
            min={0}
            value={form.employees}
            onChange={handle}
            className="input"
          />
          {errors.employees && (
            <div className="mt-1" style={{ color: '#dc2626', fontSize: 12 }}>
              {errors.employees}
            </div>
          )}
        </div>
        <div>
          <label className="label">Edición / Turno</label>
          <input
            name="edicion"
            value={form.edicion}
            onChange={handle}
            className="input"
            placeholder="Ej. Turno A"
          />
        </div>

        <div>
          <label className="label">Tiempo de producción esperado (hrs)</label>
          <input
            type="number"
            min={0}
            step={0.1}
            name="tiempoEsperado"
            value={form.tiempoEsperado}
            onChange={handle}
            className="input"
          />
          {errors.tiempoEsperado && (
            <div className="mt-1" style={{ color: '#dc2626', fontSize: 12 }}>
              {errors.tiempoEsperado}
            </div>
          )}
        </div>
        <div>
          <label className="label">Cantidad de maquinaria (total)</label>
          <input
            type="number"
            min={0}
            name="machinesTotal"
            value={form.machinesTotal}
            onChange={handle}
            className="input"
          />
          {errors.machinesTotal && (
            <div className="mt-1" style={{ color: '#dc2626', fontSize: 12 }}>
              {errors.machinesTotal}
            </div>
          )}
        </div>

        <div>
          <label className="label">Maquinaria en operación</label>
          <input
            type="number"
            min={0}
            name="machinesActive"
            value={form.machinesActive}
            onChange={handle}
            className="input"
          />
          {errors.machinesActive && (
            <div className="mt-1" style={{ color: '#dc2626', fontSize: 12 }}>
              {errors.machinesActive}
            </div>
          )}
        </div>
        <div>
          <label className="label">Color de etiqueta</label>
          <input
            type="color"
            name="color"
            value={form.color}
            onChange={handle}
            className="color"
          />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label className="label">Descripción (opcional)</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handle}
            className="textarea"
            placeholder="Qué hace esta área…"
          />
        </div>
      </div>

      <div className="flex-end mt-3">
        <button type="button" onClick={onCancel} className="btn btn-ghost">Cancelar</button>
        <button type="submit" className="btn btn-primary">
          {defaultValue ? 'Guardar cambios' : 'Guardar área'}
        </button>
      </div>
    </form>
  );
}
