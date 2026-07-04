import { Outlet, NavLink } from 'react-router-dom'
import { BookA, Mic, Headphones, BookOpenText, Sparkles, AudioLines } from 'lucide-react'
import './Sidebar.css'

export default function SidebarLayout() {
  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Sparkles size={20} />
          </div>
          <div className="sidebar-logo-text">
            <h1>WordChallenge</h1>
            <p>Master English</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="nav-item-icon"><BookA size={20} /></div>
            <span>Vocabulary</span>
          </NavLink>
          
          <NavLink 
            to="/speaking" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="nav-item-icon"><Mic size={20} /></div>
            <span>Speaking</span>
          </NavLink>
          
          <NavLink 
            to="/listening" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="nav-item-icon"><Headphones size={20} /></div>
            <span>Listening</span>
          </NavLink>
          
          <NavLink 
            to="/grammar" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="nav-item-icon"><BookOpenText size={20} /></div>
            <span>Grammar</span>
          </NavLink>

          <NavLink 
            to="/ipa" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="nav-item-icon"><AudioLines size={20} /></div>
            <span>IPA Chart</span>
          </NavLink>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-bar">
          <div className="user-profile">
            <div className="avatar">U</div>
            <span className="user-name">User</span>
          </div>
        </header>
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
