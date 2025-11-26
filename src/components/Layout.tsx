import { NavLink, Outlet } from 'react-router-dom'
import { 
  LayoutDashboard, 
  BookOpen, 
  PlusCircle, 
  MapPin, 
  Shirt, 
  User,
  Waves
} from 'lucide-react'

function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <Waves size={32} className="logo-icon" />
          <h1>DiveLog</h1>
        </div>
        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>
          <NavLink to="/log" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <BookOpen size={20} />
            Dive Log
          </NavLink>
          <NavLink to="/add-dive" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <PlusCircle size={20} />
            Add Dive
          </NavLink>
          <NavLink to="/sites" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <MapPin size={20} />
            Dive Sites
          </NavLink>
          <NavLink to="/equipment" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Shirt size={20} />
            Equipment
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <User size={20} />
            Profile
          </NavLink>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
