import React, { useState } from "react";
import PostModal from "./PostModal";
import "./Profile.css";
function Profile({ user, posts }) {
  const [selectedPost, setSelectedPost] = useState(null);
  return (
    <div className="profile-page">
      {}
      <div className="profile-header">
        <div className="profile-avatar-wrapper">
          <img
            src={user.profilePic}
            alt={user.username}
            className="profile-avatar"
          />
        </div>
        <div className="profile-info">
          <div className="profile-top-row">
            <h2 className="profile-username">{user.username}</h2>
            <button className="edit-profile-btn">Editar perfil</button>
            <button className="settings-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
              </svg>
            </button>
          </div>
          <div className="profile-stats">
            <div className="stat">
              <span className="stat-number">{user.posts}</span>
              <span className="stat-label">publicaciones</span>
            </div>
            <div className="stat">
              <span className="stat-number">
                {user.followers.toLocaleString("es-AR")}
              </span>
              <span className="stat-label">seguidores</span>
            </div>
            <div className="stat">
              <span className="stat-number">{user.following}</span>
              <span className="stat-label">seguidos</span>
            </div>
          </div>
          <div className="profile-bio">
            <span className="profile-full-name">{user.fullName}</span>
            <p>{user.bio}</p>
          </div>
        </div>
      </div>
      {}
      <div className="profile-tabs">
        <button className="tab active">
          <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
          </svg>
          PUBLICACIONES
        </button>
        <button className="tab">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
            <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          ETIQUETADO
        </button>
      </div>
      {}
      <div className="profile-grid">
        {posts.map((post) => (
          <div
            key={post.id}
            className="grid-item"
            onClick={() => setSelectedPost(post)}
          >
            <img
              src={post.imageUrl}
              alt={post.caption}
              className="grid-image"
              loading="lazy"
            />
            <div className="grid-overlay">
              <span className="grid-stat">
                ♥ {post.likes.toLocaleString("es-AR")}
              </span>
              <span className="grid-stat">
                💬 {post.comments.length}
              </span>
            </div>
          </div>
        ))}
      </div>
      {}
      {selectedPost && (
        <PostModal
          post={selectedPost}
          user={user}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  );
}
export default Profile;
