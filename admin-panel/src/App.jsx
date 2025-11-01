import { Routes, Route, Navigate } from 'react-router-dom'
import Shell from './layout/Shell'
import Areas from './pages/Areas'


export default function App(){
return (
<Shell>
<Routes>
<Route path="/" element={<Navigate to="/admin/areas" replace />} />
<Route path="/admin/areas" element={<Areas />} />
</Routes>
</Shell>
)
}