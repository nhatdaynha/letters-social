import { useState } from 'react';

function PostCard({ post, onLike }) {
  const [expanded, setExpanded] = useState(false);
  const isLongPost = post.content.length > 120;

  return (
    <article className="post-card">
      <div className="post-header">
        <strong>{post.author}</strong>
        <span className="topic-badge">{post.topic}</span>
      </div>

      <p className="post-content">
        {expanded || !isLongPost
          ? post.content
          : post.content.slice(0, 120) + '...'}
      </p>

      {isLongPost && (
        <button
          type="button"
          className="btn-text"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? 'Thu gọn ▲' : 'Xem thêm ▼'}
        </button>
      )}

      {post.location && (
        <div className="post-location">
          📍 Tọa độ đính kèm: {post.location.lat.toFixed(4)}, {post.location.lng.toFixed(4)}
        </div>
      )}

      <div className="post-footer">
        <button
          type="button"
          className={`btn-like ${post.liked ? 'liked' : ''}`}
          onClick={() => onLike(post.id)}
        >
          {post.liked ? '❤️ Đã thích' : '🤍 Thích'} ({post.likes})
        </button>
        <small>{post.createdAt}</small>
      </div>
    </article>
  );
}

export default PostCard;
