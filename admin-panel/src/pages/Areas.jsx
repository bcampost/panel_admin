import { useEffect, useState } from 'react';
import Modal from '../components/Modal.jsx';
import AreaForm from '../components/AreaForm.jsx';
import AreaCard from '../components/AreaCard.jsx';
import { AreasStore } from '../store/areas.js';

export default function Areas() {
  const [areas, setAreas] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null); // área en edición o null

  useEffect(() => { setAreas(AreasStore.list()); }, []);

  const openCreate = () => { setEditing(null); setOpen(true); };
  const openEdit = (area) => { setEditing(area); setOpen(true); };

  const onSubmit = (form) => {
    if (editing) {
      setAreas(AreasStore.update(editing.id, form));
    } else {
      const newArea = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...form
      };
      setAreas(AreasStore.add(newArea));
    }
    setOpen(false);
    setEditing(null);
  };

  const onRemove = (id) => {
    if (confirm('¿Eliminar esta área?')) setAreas(AreasStore.remove(id));
  };

  return (
    <section className="vstack" style={{ gap: 20 }}>
      <div className="hstack" style={{ justifyContent: 'space-between' }}>
        <div>
          <h2 className="title">Áreas de trabajo</h2>
          <p className="subtitle">Crea y organiza las áreas de la organización.</p>
        </div>
        <button onClick={openCreate} className="btn btn-primary">+ Nueva área</button>
      </div>

      {areas.length === 0 ? (
        <div className="card pad" style={{ textAlign: 'center' }}>
          <p className="muted">Aún no hay áreas creadas.</p>
          <button onClick={openCreate} className="btn btn-primary mt-3">
            Crear primera área
          </button>
        </div>
      ) : (
        <div className="grid cols-3">
          {areas.map(a => (
            <AreaCard
              key={a.id}
              area={a}
              onRemove={onRemove}
              onEdit={openEdit}
            />
          ))}
        </div>
      )}

      <Modal
        open={open}
        title={editing ? 'Editar área' : 'Nueva área'}
        onClose={() => { setOpen(false); setEditing(null); }}
      >
        <AreaForm
          onSubmit={onSubmit}
          onCancel={() => { setOpen(false); setEditing(null); }}
          defaultValue={editing || undefined}
        />
      </Modal>
    </section>
  );
}
