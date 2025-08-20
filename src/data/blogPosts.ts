import { BlogPost } from '../types/blog';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable Web Applications with React and Node.js',
    slug: 'scalable-web-apps-react-node',
    excerpt: 'Learn how to build highly scalable web applications using modern React and Node.js patterns and best practices.',
    content: `# Building Scalable Web Applications with React and Node.js

In this comprehensive guide, we'll explore the architecture and patterns for building scalable web applications using React and Node.js. We'll cover everything from project structure to deployment strategies.

## Key Components
- Server-side rendering with Next.js
- API design best practices
- State management with Redux Toolkit
- Database optimization techniques
- Caching strategies

## Performance Optimization
- Code splitting and lazy loading
- Image optimization
- Server-side rendering vs. static site generation
- CDN integration

## Security Considerations
- Authentication and authorization
- Input validation
- Rate limiting
- Security headers

By following these patterns, you can build applications that scale efficiently while maintaining good performance and developer experience.`,

    date: '2025-07-15',
    readTime: '8 min read',
    tags: ['React', 'Node.js', 'Performance', 'Web Development'],
    author: {
      name: 'Bernard Momanyi',
      avatar: '/avatars/bernard_working.jpg'
    }
  },
  {
    id: '2',
    title: 'Modern CSS Techniques for Responsive Design',
    slug: 'modern-css-responsive-design',
    excerpt: 'Explore the latest CSS features and techniques for creating responsive and performant user interfaces.',
    content: `# Modern CSS Techniques for Responsive Design

CSS has evolved significantly in recent years, offering powerful new features for creating responsive designs. In this article, we'll explore some of the most useful modern CSS techniques.

## CSS Grid and Flexbox
- Creating complex layouts with CSS Grid
- Flexible components with Flexbox
- Combining Grid and Flexbox for optimal results

## Responsive Typography
- Fluid typography with clamp()
- Viewport-relative units
- Line height and spacing

## Modern CSS Features
- CSS Custom Properties (variables)
- Container Queries
- Subgrid
- :has() selector
- Logical properties

## Performance Considerations
- CSS containment
- Content-visibility
- Will-change property
- Optimizing animations

By leveraging these modern CSS features, you can create more maintainable, performant, and responsive designs with less code.`,

    date: '2025-06-22',
    readTime: '6 min read',
    tags: ['CSS', 'Responsive Design', 'Frontend'],
    author: {
      name: 'Bernard Momanyi',
      avatar: '/avatars/bernard_working.jpg'
    }
  },
  {
    id: '3',
    title: 'Building Secure Web Applications: Best Practices',
    slug: 'secure-web-apps-best-practices',
    excerpt: 'A comprehensive guide to building secure web applications, covering common vulnerabilities and how to prevent them.',
    content: `# Building Secure Web Applications: Best Practices

Security should be a top priority for any web application. In this guide, we'll cover the most common security vulnerabilities and how to protect against them.

## Common Vulnerabilities
- Cross-Site Scripting (XSS)
- Cross-Site Request Forgery (CSRF)
- SQL Injection
- Authentication Bypass
- Insecure Direct Object References

## Security Headers
- Content Security Policy (CSP)
- HTTP Strict Transport Security (HSTS)
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection

## Authentication Best Practices
- Password hashing
- Multi-factor authentication
- Session management
- OAuth and OpenID Connect

## Secure Development Lifecycle
- Security requirements
- Threat modeling
- Secure coding practices
- Security testing
- Incident response

By following these best practices, you can significantly reduce the attack surface of your web applications and protect your users' data.`,

    date: '2025-05-10',
    readTime: '10 min read',
    tags: ['Security', 'Web Development', 'Best Practices'],
    author: {
      name: 'Bernard Momanyi',
      avatar: '/avatars/bernard_working.jpg'
    }
  },
  {
    id: '4',
    title: 'Mastering TypeScript: Advanced Patterns and Techniques',
    slug: 'typescript-advanced-patterns',
    excerpt: 'Dive deep into advanced TypeScript patterns that will make your code more robust and maintainable.',
    content: `# Mastering TypeScript: Advanced Patterns and Techniques

TypeScript has become an essential tool for modern web development. In this post, we'll explore advanced patterns that can elevate your TypeScript skills.

## Advanced Type Manipulation
- Mapped Types
- Conditional Types
- Template Literal Types
- Recursive Type Aliases

## Design Patterns
- Factory Pattern
- Singleton Pattern
- Strategy Pattern
- Observer Pattern

## Performance Optimization
- Type-only imports/exports
- const assertions
- Mapped type modifiers
- Utility types deep dive

## Best Practices
- Type guards and type predicates
- Declaration merging
- Namespaces vs Modules
- TypeScript configuration deep dive

By mastering these patterns, you can write more maintainable and type-safe applications.`,

    date: '2025-04-18',
    readTime: '12 min read',
    tags: ['TypeScript', 'Web Development', 'Best Practices'],
    author: {
      name: 'Bernard Momanyi',
      avatar: '/avatars/bernard_working.jpg'
    }
  },
  {
    id: '5',
    title: 'The Future of Web Development: 2025 Edition',
    slug: 'future-web-dev-2025',
    excerpt: 'Exploring the latest trends and technologies shaping the future of web development in 2025.',
    content: `# The Future of Web Development: 2025 Edition

As we move through 2025, the web development landscape continues to evolve rapidly. Here are the key trends shaping our industry.

## Emerging Technologies
- WebAssembly 2.0
- Web Components in all major frameworks
- Edge computing and edge functions
- AI-assisted development

## Framework Trends
- React Server Components adoption
- Svelte 5 and the future of reactivity
- The rise of meta-frameworks
- WebGPU for high-performance graphics

## Development Experience
- Zero-runtime CSS-in-JS
- TypeScript-first frameworks
- Improved build tools and bundlers
- Better debugging and profiling tools

## What This Means for Developers
- The skills you need to learn
- How to future-proof your career
- Resources for staying current
- Building for the next generation web

Staying ahead in web development means continuously learning and adapting to new technologies and patterns.`,

    date: '2025-03-05',
    readTime: '9 min read',
    tags: ['Web Development', 'Trends', 'Future'],
    author: {
      name: 'Bernard Momanyi',
      avatar: '/avatars/bernard_working.jpg'
    }
  },
  {
    id: '6',
    title: 'Building Accessible Web Applications: A Complete Guide',
    slug: 'web-accessibility-guide',
    excerpt: 'Learn how to build web applications that are accessible to all users, regardless of their abilities.',
    content: `# Building Accessible Web Applications: A Complete Guide

Accessibility is not just a feature—it's a necessity. This guide covers everything you need to know about building accessible web applications.

## Core Principles
- Perceivable content
- Operable interfaces
- Understandable information
- Robust content

## Practical Implementation
- Semantic HTML5 elements
- ARIA roles and attributes
- Keyboard navigation
- Focus management

## Testing for Accessibility
- Automated testing tools
- Screen reader testing
- Keyboard-only navigation
- Color contrast checkers

## Common Accessibility Pitfalls
- Insufficient color contrast
- Missing alt text
- Poor keyboard navigation
- Inaccessible forms
- Lack of focus indicators

By making accessibility a priority from the start, we can create web experiences that everyone can use and enjoy.`,
    date: '2025-02-10',
    readTime: '11 min read',
    tags: ['Accessibility', 'Web Development', 'Best Practices'],
    author: {
      name: 'Bernard Momanyi',
      avatar: '/avatars/bernard_working.jpg'
    }
  }
];
