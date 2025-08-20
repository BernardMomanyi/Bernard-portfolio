# Bernard Momanyi's Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Vite. Showcasing my skills, projects, and blog posts with a clean, accessible design.

## 🌟 Features

- 🎨 **Responsive Design** - Fully responsive layout that works on all devices
- 🌓 **Dark/Light Mode** - Toggle between themes with persistent user preference
- ✍️ **Blog Section** - Markdown-powered blog with syntax highlighting
- 🚀 **Project Showcase** - Filterable portfolio projects with detailed views
- ⚡ **Optimized Performance** - Fast loading with code splitting and lazy loading
- ♿ **Accessibility First** - Built with WCAG guidelines in mind
- 📱 **Interactive UI** - Smooth animations and transitions for better UX
- 📝 **Content Management** - Easy-to-update content structure

## 🛠️ Technologies Used

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: CSS Modules, CSS Variables for theming
- **UI/UX**: Framer Motion, React Icons
- **Content**: Markdown (with React Markdown)
- **Routing**: React Router v6
- **Build**: Vite, TypeScript, PostCSS

## 📝 Blog Management

### Adding a New Blog Post
1. Navigate to `src/data/blogPosts.ts`
2. Add a new post object with the following structure:

```typescript
{
  id: 'unique-id',
  title: 'Your Post Title',
  slug: 'url-friendly-title',
  excerpt: 'Brief summary (max 160 characters)',
  content: '# Your Post Content\n\nWrite in Markdown format...',
  date: 'YYYY-MM-DD',
  readTime: 'X min read',
  tags: ['Technology', 'Web Development'],
  author: {
    name: 'Bernard Momanyi',
    avatar: '/avatars/bernard_working.jpg'
  }
}
```

### Formatting Guidelines
- Use standard Markdown for content
- Add code blocks with language specification for syntax highlighting
- Use semantic HTML where needed
- Keep paragraphs concise and scannable
- Use meaningful alt text for images

### Post Management
- All posts are managed in `src/data/blogPosts.ts`
- The most recent posts appear first
- Tags are used for categorization and filtering

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Project Structure

```
src/
  ├── components/     # Reusable UI components
  ├── data/          # Blog posts and other data
  ├── pages/         # Page components
  ├── styles/        # Global styles and CSS modules
  └── types/         # TypeScript type definitions
```

## Deployment

This project is configured for deployment on Vercel. Pushing to the main branch will trigger an automatic deployment.

## Technologies Used

- React 18
- TypeScript
- React Router
- CSS Modules
- Markdown for content
