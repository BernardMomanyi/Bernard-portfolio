import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { BlogList } from '../components/blog';
import { blogPosts } from '../data/blogPosts';
import SEO from '../components/SEO';
import '../styles/blog.css';

const POSTS_PER_PAGE = 6;

const BlogPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTag, setSelectedTag] = useState<string | null>(
    searchParams.get('tag')
  );
  
  // Update URL when tag changes
  const updateSearchParams = (params: { tag?: string | null }) => {
    const newSearchParams = new URLSearchParams(location.search);
    if (params.tag) {
      newSearchParams.set('tag', params.tag);
    } else {
      newSearchParams.delete('tag');
    }
    window.history.replaceState({}, '', `${location.pathname}?${newSearchParams.toString()}`);
  };

  // Get all unique tags from blog posts
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    blogPosts.forEach(post => {
      post.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, []);

  // Filter posts by selected tag
  const filteredPosts = useMemo(() => {
    if (!selectedTag) return blogPosts;
    return blogPosts.filter(post => post.tags.includes(selectedTag));
  }, [selectedTag]);

  // Pagination
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handleTagClick = (tag: string | null) => {
    const newTag = selectedTag === tag ? null : tag;
    setSelectedTag(newTag);
    updateSearchParams({ tag: newTag });
    setCurrentPage(1);
  };

  const clearTagFilter = () => {
    setSelectedTag(null);
    updateSearchParams({ tag: null });
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="blog-page">
      <SEO 
        title="Blog | Bernard Momanyi"
        description="Read the latest articles about web development, cybersecurity, and technology by Bernard Momanyi."
      />
      
      <header className="blog-header">
        <div className="container">
          <p className="blog-description">
            Thoughts, tutorials, and insights on web development, cybersecurity, and technology.
          </p>
        </div>
      </header>

      <BlogList posts={paginatedPosts} />
      
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`pagination-button ${currentPage === page ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
              aria-label={`Go to page ${page}`}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogPage;
