const API_URL = 'https://' + 'jsonplaceholder' + '.' + 'typicode' + '.com/posts';

const SAMPLE_AUTHORS = [
  'Thanh Trúc',
  'Quốc Bảo',
  'Khánh Linh',
  'Tuấn Kiệt',
  'Ngọc Hân'
];

const SAMPLE_TOPICS = [
  'React',
  'JavaScript',
  'UI/UX',
  'Chia sẻ học tập',
  'Công nghệ'
];

const SAMPLE_CONTENTS = [
  'Mình vừa hoàn thành tích hợp bản đồ Mapbox vào dự án React. Cảm giác bấm chọn tọa độ trên bản đồ rồi gắn thẳng vào bài viết rất trực quan!',
  'Mẹo nhỏ cho các bạn mới học: luôn dùng AbortController trong useEffect khi gọi API để tránh lỗi cập nhật state khi component đã bị đóng.',
  'Giao diện nền tối (Dark Mode) kết hợp hiệu ứng kính mờ giúp nhìn lâu không bị mỏi mắt, đặc biệt là khi làm bài tập buổi tối.',
  'Hôm nay học được cách tách riêng tầng dịch vụ postService.js ra khỏi giao diện, nhờ vậy code trong App.jsx gọn gàng và dễ bảo trì hơn hẳn.',
  'Có bạn nào thử tính năng tìm kiếm địa điểm (Geocoder) trên bản đồ chưa? Chỉ cần gõ tên quận hoặc trường học là marker tự nhảy tới đúng chỗ luôn.'
];

export async function getPosts(signal) {
  const response = await fetch(`${API_URL}?_limit=5`, { signal });
  if (!response.ok) throw new Error('Không tải được bài viết');
  const data = await response.json();

  return data.map((item, index) => ({
    id: `api-${item.id}`,
    author: SAMPLE_AUTHORS[index % SAMPLE_AUTHORS.length],
    topic: SAMPLE_TOPICS[index % SAMPLE_TOPICS.length],
    content: SAMPLE_CONTENTS[index % SAMPLE_CONTENTS.length],
    likes: (index + 1) * 2,
    liked: false,
    createdAt: `${(index + 1) * 15} phút trước`,
    comments: [],
    location: null
  }));
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: post.topic,
      body: post.content,
      userId: 1
    })
  });
  if (!response.ok) throw new Error('Gửi bài viết thất bại');
  return response.json();
}
