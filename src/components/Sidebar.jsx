import React from "react";
import "./Sidebar.css";
const suggestions = [
  { user: "miau_lover", subtitle: "Sugerido para vos", seed: "miau" },
  { user: "gatera_oficial", subtitle: "Te sigue", seed: "gatera" },
  { user: "felino.vibes", subtitle: "Nuevo en Catagram", seed: "felino" },
  { user: "catsofbsas", subtitle: "Sugerido para vos", seed: "cats" },
  { user: "kitty.argentina", subtitle: "Sugerido para vos", seed: "kitty" },
];
function Sidebar({ user, setCurrentView }) {
  return (
    <aside className="sidebar">
      {}
      <div className="sidebar-user" onClick={() => setCurrentView("profile")}>
        <img
          src={user.profilePic}
          alt={user.username}
          className="sidebar-avatar"
        />
        <div className="sidebar-user-info">
          <span className="sidebar-username">{user.username}</span>
          <span className="sidebar-fullname">{user.fullName}</span>
        </div>
        <button className="sidebar-switch">Cambiar</button>
      </div>
      {}
      <div className="sidebar-suggestions-header">
        <span>Sugerencias para vos</span>
        <button className="see-all-btn">Ver todo</button>
      </div>
      <div className="sidebar-suggestions">
        {suggestions.map((s) => (
          <div key={s.user} className="suggestion-item">
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${s.seed}`}
              alt={s.user}
              className="suggestion-avatar"
            />
            <div className="suggestion-info">
              <span className="suggestion-user">{s.user}</span>
              <span className="suggestion-subtitle">{s.subtitle}</span>
            </div>
            <button className="follow-btn">Seguir</button>
          </div>
        ))}
      </div>
      <div className="sidebar-footer">
        <div className="footer-links">
          Sobre nosotros · Ayuda · Privacidad · Términos
        </div>
        <div className="footer-copyright">© 2025 Catagram</div>
      </div>
    </aside>
  );
}
export default Sidebar;
