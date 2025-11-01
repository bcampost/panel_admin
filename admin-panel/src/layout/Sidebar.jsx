import { NavLink } from 'react-router-dom'


export default function Sidebar(){
return (
<aside className="sidebar">
<div className="sidebar-inner">
<div className="brand">
<div className="brand-badge">AP</div>
<div>
<h1 className="brand-title">Admin Pro</h1>
<p className="brand-sub">Panel de control</p>
</div>
</div>
<nav className="nav">
<NavLink to="/admin/areas" className={({isActive})=> isActive? 'active':''}>Áreas de trabajo</NavLink>
</nav>
<div className="version">v0.1.0</div>
</div>
</aside>
)
}