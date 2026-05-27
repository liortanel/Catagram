import React, { useState } from "react";
import "./Post.css";
function Post({ post, user, onSelect }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  function handleLike() {
    if (liked) {
      setLikeCount((prev) => prev - 1);
    } else {
      setLikeCount((prev) => prev + 1);
    }
    setLiked(!liked);
  }
  return (
    <article className="post">
      {}
      <div className="post-header">
        <div className="post-user-info">
          <img
            src={user.profilePic}
            alt={user.username}
            className="post-avatar"
          />
          <div>
            <span className="post-username">{user.username}</span>
            <span className="post-location">Buenos Aires, Argentina</span>
          </div>
        </div>
        <button className="post-more">•••</button>
      </div>
      {}
      <div className="post-image-wrapper" onClick={() => onSelect(post)}>
        <img
          src={post.imageUrl}
          alt={post.caption}
          className="post-image"
          loading="lazy"
        />
      </div>
      {}
      <div className="post-actions">
        <div className="post-actions-left">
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
          <button className="action-btn" onClick={() => onSelect(post)}>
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
        </div>
        <button
          className={`action-btn save-btn ${saved ? "saved" : ""}`}
          onClick={() => setSaved(!saved)}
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
      {}
      <div className="post-likes">
        {likeCount.toLocaleString("es-AR")} Me gusta
      </div>
      {}
      <div className="post-caption">
        <span className="post-caption-user">{user.username}</span>{" "}
        {post.caption}
      </div>
      {}
      {post.comments.length > 0 && (
        <div className="post-comments-preview">
          <button className="view-comments-btn" onClick={() => onSelect(post)}>
            Ver los {post.comments.length} comentarios
          </button>
          <div className="comment-preview">
            <span className="comment-user">{post.comments[0].user}</span>{" "}
            {post.comments[0].text}
          </div>
        </div>
      )}
      {}
      <div className="post-date">{post.date}</div>
      {}
      <div className="post-comment-input">
        <span className="emoji-btn">😊</span>
        <input
          type="text"
          placeholder="Agregá un comentario..."
          className="comment-field"
        />
        <button className="publish-btn">Publicar</button>
      </div>
    </article>
  );
}
export default Post;
