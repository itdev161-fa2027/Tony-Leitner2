import { Link } from 'react-router-dom';
import removeMarkdown from 'remove-markdown';
import './PostCard.css';

const PostCard = ({ post }) => {
  const preview = removeMarkdown(post.body);
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="post-card">
      <Link to={`/posts/${post._id}`} className="post-card-link">
        <h2>{post.title}</h2>
        <div className="post-meta">
          <span className="post-author">By {post.user?.name || 'Unknown'}</span>
          <span className="post-category">{post.category || 'General'}</span>
          <span className="post-date">{formatDate(post.createDate)}</span>
        </div>
        <p className="post-preview">{preview.substring(0, 150)}{preview.length > 150 ? '...' : ''}</p>
        <span className="read-more">Read more {'\u2192'}</span>
      </Link>
    </div>
  );
};

export default PostCard;
