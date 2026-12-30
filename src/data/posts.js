export const initialPosts = [
  {
    id: 'local-1',
    author: 'Minh Anh',
    topic: 'React',
    content: 'Hôm nay mình đã hiểu cách dùng useEffect và cleanup để quản lý vòng đời component và tránh rò rỉ bộ nhớ!',
    likes: 5,
    liked: false,
    createdAt: '2 giờ trước',
    location: null
  },
  {
    id: 'local-2',
    author: 'Hoàng Nam',
    topic: 'JavaScript',
    content: 'Fetch API kết hợp với async/await và AbortController giúp code gọi dữ liệu bất đồng bộ sạch sẽ và an toàn hơn rất nhiều.',
    likes: 3,
    liked: true,
    createdAt: '1 giờ trước',
    location: null
  }
];
