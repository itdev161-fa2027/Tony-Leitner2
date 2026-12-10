import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import { POST_CATEGORIES } from '../components/PostForm';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('All');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts(category);
        setPosts(data);
        setError(null);
      } catch (err) {
        setError('Failed to load posts. Make sure the backend server is running.');
        console.error(err);
      } finally { setLoading(false); }
    };
    fetchPosts();
  }, [category]);

  if (loading) return <div className="container loading">Loading posts...</div>;
  if (error) return <div className="container error">{error}</div>;

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>
        {user ? (
          <>
            <p className="auth-message">Welcome back, {user.name || 'User'}!</p>
            <Link to="/posts/new" className="submit-button home-create-button">Create Post</Link>
          </>
        ) : (
          <p className="auth-message"><Link to="/login">Login</Link> or <Link to="/register">register</Link> to create posts.</p>
        )}
      </div>
      <div className="category-filter" aria-label="Filter posts by category">
        <label htmlFor="category-filter">Category</label>
        <select
          id="category-filter"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">All</option>
          {POST_CATEGORIES.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      {posts.length === 0 ? <div className="no-posts"><p>No posts match this category.</p></div> : (
        <div className="posts-list">{posts.map(post => <PostCard key={post._id} post={post} />)}</div>
      )}
    </div>
  );
};

export default Home;
