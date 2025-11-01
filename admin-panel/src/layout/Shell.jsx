import Sidebar from './Sidebar'
import Topbar from './Topbar'


export default function Shell({ children }){
return (
<div className="app-grid">
<Sidebar />
<div>
<Topbar />
<main className="container main">
{children}
</main>
</div>
</div>
)
}