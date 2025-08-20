import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../../types/blog';
import { format } from 'date-fns';
import '../../styles/blog.css';

interface BlogListProps {
  posts: BlogPost[];
  isLoading?: boolean;
  error?: Error | null;
}

const BlogList: React.FC<BlogListProps> = ({ 
  posts = [], 
  isLoading = false, 
  error = null 
}) => {
  // Handle loading state
  if (isLoading) {
    return (
      <div className="blog-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="blog-card loading">
            <div className="blog-card-image loading-skeleton"></div>
            <div className="blog-card-content">
              <div className="blog-card-meta">
                <span className="loading-skeleton skeleton-md"></span>
                <span className="loading-skeleton skeleton-sm"></span>
              </div>
              <h3 className="blog-card-title loading-skeleton skeleton-lg"></h3>
              <p className="blog-card-excerpt">
                <span className="loading-skeleton skeleton-xl"></span>
                <span className="loading-skeleton skeleton-xl"></span>
                <span className="loading-skeleton skeleton-70"></span>
              </p>
              <div className="blog-card-tags">
                {Array.from({ length: 2 }).map((_, i) => (
                  <span key={i} className="tag loading-skeleton skeleton-sm"></span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="no-posts">
        <h3>Something went wrong</h3>
        <p>We couldn't load the blog posts. Please try again later.</p>
        <button 
          className="btn btn-primary"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  // Handle empty state
  if (!posts || posts.length === 0) {
    return (
      <div className="blog-empty">
        <p>No blog posts found.</p>
      </div>
    );
  }

  // Render posts directly without useMemo
  return (
    <div className="blog-grid">
      {posts.map((post, index) => (
        <article 
          key={post.id} 
          className={`blog-card animate-fade-in`} 
          data-index={index}
        >
          <Link to={`/blog/${post.slug}`} className="blog-card-link" aria-label={`Read more about ${post.title}`}>
            {post.image && (
              <div className="blog-card-image">
                <img 
                  src={post.image} 
                  alt="" 
                  loading="lazy"
                  width={400}
                  height={250}
className="blog-card-img-bg"
                />
              </div>
            )}
            <div className="blog-card-content">
              <div className="blog-card-meta">
                <time dateTime={post.date} className="post-date">
                  {format(new Date(post.date), 'MMMM d, yyyy')}
                </time>
                <span className="post-read-time">{post.readTime}</span>
              </div>
              <h3 className="blog-card-title">{post.title}</h3>
              <p className="blog-card-excerpt">{post.excerpt}</p>
              <div className="blog-card-tags">
                {post.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
                {post.tags.length > 3 && (
                  <span className="tag-more">+{post.tags.length - 3} more</span>
                )}
              </div>
              <div className="blog-card-author">
                <img 
                  src={post.author.avatar} 
                  alt={post.author.name}
                  className="author-avatar"
                  width={32}
                  height={32}
                  loading="lazy"
                />
                <span className="author-name">{post.author.name}</span>
              </div>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
};

export default BlogList;
