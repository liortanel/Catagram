import React, { useState } from "react";
import "./PostModal.css";
function PostModal({ post, user, onClose }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(post.comments);
  function handleLike() {
    if (liked) {
      setLikeCount((prev) => prev - 1);
    } else {
      setLikeCount((prev) => prev + 1);
    }
    setLiked(!liked);
  }
  function handleComment(e) {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { user: user.username, text: newComment }]);
    setNewComment("");
  }
  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose();
  }
  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-container">
        {}
        <div className="modal-image-section">
          <img
            src={post.imageUrl}
            alt={post.caption}
            className="modal-image"
          />
        </div>
        {}
        <div className="modal-right">
          {}
          <div className="modal-header">
            <img
              src={user.profilePic}
              alt={user.username}
              className="modal-avatar"
            />
            <div className="modal-user-info">
              <span className="modal-username">{user.username}</span>
              <span className="modal-location">Buenos Aires, Argentina</span>
            </div>
            <button className="modal-more">•••</button>
          </div>
          {}
          <div className="modal-comments">
            {}
            <div className="modal-comment modal-caption-block">
              <img
                src={user.profilePic}
                alt={user.username}
                className="comment-avatar"
              />
              <div>
                <span className="comment-username">{user.username}</span>{" "}
                <span className="comment-text">{post.caption}</span>
                <div className="comment-date">{post.date}</div>
              </div>
            </div>
            {}
            {comments.map((c, i) => (
              <div key={i} className="modal-comment">
                <div className="comment-avatar-placeholder">
                  {c.user[0].toUpperCase()}
                </div>
                <div>
                  <span className="comment-username">{c.user}</span>{" "}
                  <span className="comment-text">{c.text}</span>
                </div>
              </div>
            ))}
          </div>
          {}
          <div className="modal-actions">
            <div className="modal-actions-row">
              <button
                className={`action-btn like-btn ${liked ? "liked" : ""}`}
                onClick={handleLike}
              >
                {liked ? (
                  <svg viewBox="0 0 24 24" fill="#ed4956" width="24" height="24">
                    <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.72Z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                    <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.72Z" />
                  </svg>
                )}
              </button>
              <button className="action-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                  <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" />
                </svg>
              </button>
              <button className="action-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
              <button
                className={`action-btn save-btn ${saved ? "saved" : ""}`}
                onClick={() => setSaved(!saved)}
                style={{ marginLeft: "auto" }}
              >
                {saved ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                    <polygon points="20 3 20 22 12 18 4 22 4 3" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                    <polygon points="20 3 20 22 12 18 4 22 4 3" />
                  </svg>
                )}
              </button>
            </div>
            <div className="modal-likes">
              {likeCount.toLocaleString("es-AR")} Me gusta
            </div>
            <div className="modal-post-date">{post.date}</div>
          </div>
          {}
          <form className="modal-comment-form" onSubmit={handleComment}>
            <span className="modal-emoji">😊</span>
            <input
              type="text"
              placeholder="Agregá un comentario..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="modal-comment-input"
            />
            <button
              type="submit"
              className="modal-publish-btn"
              disabled={!newComment.trim()}
            >
              Publicar
            </button>
          </form>
        </div>
        {}
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
      </div>
    </div>
  );
}
export default PostModal;
