import React from "react";
import Post from "./Post";
import "./Feed.css";
function Feed({ posts, user, onSelectPost, loading }) {
  if (loading) {
    return (
      <div className="feed-loading">
        {[1, 2, 3].map((i) => (
          <div key={i} className="post-skeleton">
            <div className="skeleton-header">
              <div className="skeleton-avatar" />
              <div className="skeleton-lines">
                <div className="skeleton-line short" />
                <div className="skeleton-line shorter" />
              </div>
            </div>
            <div className="skeleton-image" />
            <div className="skeleton-footer">
              <div className="skeleton-line short" />
              <div className="skeleton-line medium" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="feed">
      {posts.map((post) => (
        <Post
          key={post.id}
          post={post}
          user={user}
          onSelect={onSelectPost}
        />
      ))}
    </div>
  );
}
export default Feed;
