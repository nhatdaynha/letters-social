import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import NewsFeed from './components/NewsFeed';
import CreatePostForm from './components/CreatePostForm';
import MapView from './components/MapView';
import { initialPosts } from './data/posts';
import { getPosts, sendPost } from './services/postService';
import './App.css';

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('Tất cả');
  const [likedOnly, setLikedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  // State Mapbox Buổi 9
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [attachedLocation, setAttachedLocation] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        setLoading(true);
        setError('');
        const apiPosts = await getPosts(controller.signal);
        setPosts(current => [...current, ...apiPosts]);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadPosts();
    return () => controller.abort();
  }, []);

  function handleLike(id) {
    setPosts(current => current.map(post => post.id === id
      ? { ...post, liked: !post.liked,
          likes: post.likes + (post.liked ? -1 : 1) }
      : post));
  }

  async function handleAddPost(newPost) {
    try {
      setSending(true);
      setSendError('');
      await sendPost(newPost);
      const localPost = {
        id: `local-${Date.now()}`,
        ...newPost,
        location: attachedLocation,
        likes: 0,
        liked: false,
        createdAt: 'Vừa xong',
        comments: []
      };
      setPosts(current => [localPost, ...current]);
      setAttachedLocation(null);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic('Tất cả');
      setLikedOnly(false);
    } catch (err) {
      setSendError(err.message);
      throw err;
    } finally {
      setSending(false);
    }
  }

  const filteredPosts = posts.filter(post =>
    (selectedTopic === 'Tất cả' || post.topic === selectedTopic) &&
    (!likedOnly || post.liked)
  );

  return (
    <div className="night-sky">
      {/* Trang trí trăng và sao 2 bên màn hình */}
      <div className="sky-decorations" aria-hidden="true">
        <div className="moon-left"></div>
        <span className="star s1">✦</span>
        <span className="star s2">★</span>
        <span className="star s3">✦</span>
        <span className="star s4">✧</span>
        <span className="star s5">✦</span>
        <span className="star s6">★</span>
        <span className="star s7">✧</span>
        <span className="star s8">✦</span>
      </div>

      <Header />
      <main className="container">
        <div className="toolbar">
          <button
            type="button"
            className="btn-primary"
            onClick={() => setShowForm(v => !v)}
          >
            {showForm ? '✕ Đóng biểu mẫu' : '✦ Tạo bài viết'}
          </button>
          <button type="button" onClick={() => setShowFeed(v => !v)}>
            {showFeed ? '👁 Ẩn bảng tin' : '👁 Hiện bảng tin'}
          </button>
          <button type="button" onClick={() => setShowMap(v => !v)}>
            {showMap ? '🗺 Ẩn bản đồ' : '🗺 Hiện bản đồ'}
          </button>
        </div>

        {showMap && (
          <section className="map-panel">
            <h2>🌌 Bản đồ cộng đồng Letters Social Mini</h2>
            <MapView onLocationChange={setSelectedLocation} />
            {selectedLocation ? (
              <div className="map-actions">
                <p>
                  Tọa độ đã chọn: <strong>{selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}</strong>
                </p>
                <button
                  type="button"
                  className="btn-accent"
                  onClick={() => {
                    setAttachedLocation(selectedLocation);
                    setShowForm(true);
                  }}
                >
                  {attachedLocation ? '✓ Đã gắn vị trí vào bài đăng' : '📍 Sử dụng vị trí này cho bài đăng'}
                </button>
              </div>
            ) : (
              <p className="hint-text">Nhấn vào bản đồ hoặc gõ vào ô tìm kiếm để chọn vị trí.</p>
            )}
          </section>
        )}

        {showForm && (
          <div className="form-wrapper">
            {sending && <p role="status" className="status-text">⏳ Đang gửi bài viết...</p>}
            {sendError && <p role="alert" className="alert-box">{sendError}</p>}
            {attachedLocation && (
              <div className="attached-banner">
                <span>📍 Đang đính kèm vị trí ({attachedLocation.lat.toFixed(4)}, {attachedLocation.lng.toFixed(4)})</span>
                <button type="button" className="btn-text" onClick={() => setAttachedLocation(null)}>Gỡ</button>
              </div>
            )}
            <CreatePostForm onAddPost={handleAddPost} />
          </div>
        )}

        <div className="filters">
          <div className="filter-item">
            <label htmlFor="topic-filter">Chủ đề:</label>
            <select
              id="topic-filter"
              value={selectedTopic}
              onChange={e => setSelectedTopic(e.target.value)}
            >
              <option>Tất cả</option>
              <option>React</option>
              <option>JavaScript</option>
              <option>UI/UX</option>
              <option>Chia sẻ học tập</option>
              <option>Công nghệ</option>
            </select>
          </div>

          <label className="checkbox-item">
            <input
              type="checkbox"
              checked={likedOnly}
              onChange={e => setLikedOnly(e.target.checked)}
            />
            <span>Chỉ xem bài đã thích</span>
          </label>
        </div>

        {loading && <p role="status" className="status-text">✨ Đang tải bài viết từ API...</p>}
        {error && <p role="alert" className="alert-box">⚠️ {error}. Đang dùng dữ liệu mẫu.</p>}
        {showFeed && (
          <NewsFeed posts={filteredPosts} onLike={handleLike} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
