import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BlogPost } from '../../types/blog';
import { format } from 'date-fns';
import ReactMarkdown, { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';
import '../../styles/blog.css';

type MarkdownComponentProps = {
  node?: any;
  children?: React.ReactNode;
  [key: string]: any;
};

type CodeProps = MarkdownComponentProps & {
  inline?: boolean;
  className?: string;
};

interface BlogPostComponentProps {
  posts: BlogPost[];
}

const BlogPostComponent: React.FC<BlogPostComponentProps> = ({ posts }) => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundPost = posts.find((p) => p.slug === slug);
    setPost(foundPost || null);
    setLoading(false);
    
    // Scroll to top when post changes
    window.scrollTo(0, 0);
    
    // Update document title
    if (foundPost) {
      document.title = `${foundPost.title} | Bernard Momanyi`;
    }
    
    return () => {
      document.title = 'Bernard Momanyi | Full Stack Developer & Cybersecurity Expert';
    };
  }, [slug, posts]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!post) {
    return (
      <div className="not-found">
        <h2>Post not found</h2>
        <Link to="/blog" className="btn btn-primary">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="blog-post">
      <div className="container">
        <header className="blog-header">
          <div className="blog-meta">
            <div className="blog-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="blog-tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="blog-date">
              {format(new Date(post.date), 'MMMM d, yyyy')} · {post.readTime}
            </div>
          </div>
          <h1 className="blog-post-title">{post.title}</h1>
          <div className="blog-author">
            <img 
              src={post.author.avatar} 
              alt={post.author.name} 
              className="blog-avatar"
              loading="lazy"
            />
            <div>
              <div className="author-name">{post.author.name}</div>
              <div className="post-date">
                {format(new Date(post.date), 'MMMM d, yyyy')}
              </div>
            </div>
          </div>
        </header>

        {post.image && (
          <div className="blog-post-image">
            <img 
              src={post.image} 
              alt={post.title} 
              loading="lazy"
            />
          </div>
        )}

        <div className="blog-post-content">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]} 
            rehypePlugins={[rehypeHighlight]}
            components={{
              h1: (props: MarkdownComponentProps) => <h1 className="blog-h1" {...props} />,
              h2: (props: MarkdownComponentProps) => <h2 className="blog-h2" {...props} />,
              h3: (props: MarkdownComponentProps) => <h3 className="blog-h3" {...props} />,
              p: (props: MarkdownComponentProps) => <p className="blog-p" {...props} />,
              a: (props: MarkdownComponentProps) => (
                <a 
                  className="blog-a" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  {...props} 
                />
              ),
              ul: (props: MarkdownComponentProps) => <ul className="blog-ul" {...props} />,
              ol: (props: MarkdownComponentProps) => <ol className="blog-ol" {...props} />,
              li: (props: MarkdownComponentProps) => <li className="blog-li" {...props} />,
              code: ({
                node,
                inline = false,
                className = '',
                children,
                ...props
              }: CodeProps) => {
                if (inline) {
                  return <code className="blog-inline-code" {...props}>{children}</code>;
                }
                return (
                  <pre className="blog-code-block">
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                );
              },
              blockquote: (props: MarkdownComponentProps) => (
                <blockquote className="blog-blockquote" {...props} />
              ),
            } as Components}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <footer className="blog-post-footer">
          <Link to="/blog" className="btn btn-secondary">
            ← Back to Blog
          </Link>
        </footer>
      </div>
    </article>
  );
};

export { BlogPostComponent };
export default BlogPostComponent;
