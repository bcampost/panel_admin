export default function AreaCard({ area, onRemove, onEdit }) {
  const pct = area.machinesTotal > 0
    ? Math.min(100, Math.round((area.machinesActive / area.machinesTotal) * 100))
    : 0;

  return (
    <div className="card pad">
      <div className="area-head">
        <div className="hstack">
          <span className="color-dot" style={{ backgroundColor: area.color }} />
          <div>
            <h3 className="area-name">{area.name}</h3>
            <p className="area-meta">
              Responsable: {area.head || '—'}{area.edicion ? ` • ${area.edicion}` : ''}
            </p>
          </div>
        </div>
        <div className="hstack">
          <button
            onClick={() => onEdit?.(area)}
            className="btn btn-ghost"
            aria-label="Editar"
          >
            Editar
          </button>
          <button
            onClick={() => onRemove?.(area.id)}
            className="btn btn-ghost"
            aria-label="Eliminar"
          >
            Eliminar
          </button>
        </div>
      </div>

      {area.description && (
        <p className="mt-3" style={{ color: '#334155' }}>{area.description}</p>
      )}

      <div className="mt-3 hstack" style={{ flexWrap: 'wrap' }}>
        <span className="badge">{area.employees ?? 0} empleados</span>
        <span className="badge">{area.tiempoEsperado ?? 0} h esperadas</span>
        <span className="badge">
          {area.machinesActive ?? 0}/{area.machinesTotal ?? 0} máquinas
        </span>
      </div>

      <div className="mt-3">
        <div className="progress" aria-label="Porcentaje de maquinaria en operación">
          <div className="progress-bar" style={{ width: pct + '%' }} />
        </div>
        <div className="area-meta mt-1">{pct}% en operación</div>
      </div>
    </div>
  );
}
