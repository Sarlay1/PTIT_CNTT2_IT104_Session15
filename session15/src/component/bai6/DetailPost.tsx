import React from 'react';

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface DetailPostProps {
  post: Post;
}

const DetailPost: React.FC<DetailPostProps> = ({ post }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: '12px', marginBottom: '16px', borderRadius: '6px' }}>
      <h3>{post.title}</h3>
      <p><strong>Nội dung:</strong> {post.content}</p>
      <p><strong>Tác giả:</strong> {post.author}</p>
      <p><em>ID bài viết:</em> {post.id}</p>
    </div>
  );
};

export default DetailPost;