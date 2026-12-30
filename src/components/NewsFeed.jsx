import PostCard from './PostCard';

function NewsFeed({ posts, onLike }) {
  if (posts.length === 0) {
    return (
      <p className="empty-feed">
        Chưa có bài viết nào. Hãy đăng bài đầu tiên!
      </p>
    );
  }

  return (
    <section className="news-feed">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onLike={onLike} />
      ))}
    </section>
  );
}

export default NewsFeed;
