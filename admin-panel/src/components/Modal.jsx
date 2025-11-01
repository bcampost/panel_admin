export default function Modal({ open, title, children, onClose }){
if(!open) return null
return (
<div className="modal-backdrop" role="dialog" aria-modal="true">
<div className="card modal">
<div className="modal-header">
<h3 className="m-0" style={{fontWeight:800}}>{title}</h3>
<button onClick={onClose} className="btn btn-ghost" aria-label="Cerrar">×</button>
</div>
<div className="modal-body">{children}</div>
</div>
</div>
)
}