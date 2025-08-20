import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { BlogPost } from '../types/blog';
import SEO from '../components/SEO';
import { format } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';
import '../styles/blog-post.css';

type BlogPostPageParams = {
  slug: string;
};

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<BlogPostPageParams>();
  const navigate = useNavigate();
  const post = blogPosts.find((p: BlogPost) => p.slug === slug);

  // Get related posts (excluding current post)
  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return blogPosts
      .filter((p) => p.id !== post.id && p.tags.some(tag => post.tags.includes(tag)))
      .slice(0, 3);
  }, [post]);

  if (!post) {
    return (
      <div className="blog-post-not-found container">
        <h1>Post not found</h1>
        <p>The requested blog post could not be found.</p>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/blog')}
        >
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      <SEO 
        title={`${post.title} | Bernard Momanyi`}
        description={post.excerpt}
        image={post.image}
        article={true}
      />
      
      <article className="blog-post-container">
        <div className="container">
          <header className="blog-post-header">
            <h1 className="blog-post-title">{post.title}</h1>
            <div className="blog-post-meta">
              <div className="author-info">
                <img 
                  src={post.author.avatar} 
                  alt={post.author.name} 
                  className="author-avatar"
                  loading="lazy"
                />
                <span className="author-name">{post.author.name}</span>
              </div>
              <time dateTime={post.date} className="post-date">
                {format(new Date(post.date), 'MMMM d, yyyy')}
              </time>
              <span className="read-time">{post.readTime}</span>
            </div>
          </header>

          <div className="blog-post-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              components={{
                h1: ({node, ...props}) => <h1 className="blog-h1" {...props} />,
                h2: ({node, ...props}) => <h2 className="blog-h2" {...props} />,
                h3: ({node, ...props}) => <h3 className="blog-h3" {...props} />,
                p: ({node, ...props}) => <p className="blog-p" {...props} />,
                a: ({node, ...props}) => <a className="blog-a" target="_blank" rel="noopener noreferrer" {...props} />,
                code: ({node, inline, className, children, ...props}) => {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <pre className="blog-pre">
                      <code className={className} {...props}>
                        {children}
                      </code>
                    </pre>
                  ) : (
                    <code className="blog-inline-code" {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <footer className="blog-post-footer">
            <div className="blog-post-tags">
              {post.tags.map((tag: string) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </footer>
        </div>

        {relatedPosts.length > 0 && (
          <div className="related-posts">
            <h2>Related Posts</h2>
            <div className="related-posts-grid">
              {relatedPosts.map((relatedPost: BlogPost) => (
                <div 
                  key={relatedPost.id}
                  className="related-post-card"
                  onClick={() => navigate(`/blog/${relatedPost.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && navigate(`/blog/${relatedPost.slug}`)}
                >
                  {relatedPost.image && (
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title}
                      className="related-post-image"
                      loading="lazy"
                    />
                  )}
                  <div className="related-post-content">
                    <h3 className="related-post-title">{relatedPost.title}</h3>
                    <p className="related-post-excerpt">{relatedPost.excerpt}</p>
                    <div className="related-post-meta">
                      <time dateTime={relatedPost.date} className="related-post-date">
                        {format(new Date(relatedPost.date), 'MMM d, yyyy')}
                      </time>
                      <span className="related-post-read-time">
                        {relatedPost.readTime} min read
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="blog-post-actions container">
          <button 
            className="btn btn-outline"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/blog')}
          >
            Back to Blog
          </button>
        </div>
      </article>
    </div>
  );
};

export default BlogPostPage;
