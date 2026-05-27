import React from "react";
import "./Header.css";
function Header({ currentView, setCurrentView, user }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-logo" onClick={() => setCurrentView("feed")}>
          Catagram
        </div>
        <div className="header-search">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Buscar" className="search-input" />
        </div>
        <nav className="header-nav">
          <button
            className={`nav-btn ${currentView === "feed" ? "active" : ""}`}
            onClick={() => setCurrentView("feed")}
            title="Inicio"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M9.005 16.545a2.997 2.997 0 0 1 2.997-2.997A2.997 2.997 0 0 1 15 16.545V22h7V11.543L12 2 2 11.543V22h7.005Z" />
            </svg>
          </button>
          <button className="nav-btn" title="Explorar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
              <circle cx="10.5" cy="10.5" r="7.5" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
          </button>
          <button className="nav-btn" title="Notificaciones">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
              <path d="M20.005 14.423a13.08 13.08 0 0 1-2.003-6.974C18.002 4.016 15.235.993 11.989 1 8.742 1.007 6 4.025 6 7.455a13.062 13.062 0 0 1-2.003 6.968L2 17h20l-1.995-2.577Z" />
              <path d="M13.5 21a1.5 1.5 0 0 1-3 0" />
            </svg>
          </button>
          <button
            className={`nav-btn profile-btn ${currentView === "profile" ? "active" : ""}`}
            onClick={() => setCurrentView("profile")}
            title="Perfil"
          >
            <img
              src={user.profilePic}
              alt="Mi perfil"
              className="header-avatar"
            />
          </button>
        </nav>
      </div>
    </header>
  );
}
export default Header;
