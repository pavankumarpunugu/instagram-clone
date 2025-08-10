# Deploying Instagram Clone to Netlify

This guide shows you how to deploy your Instagram clone to Netlify.

## Quick Setup

1. **Connect your Repository**
   - Push this code to a Git repository (GitHub, GitLab, etc.)
   - Go to [Netlify](https://netlify.com) and sign up/login
   - Click "New site from Git"
   - Connect your repository

2. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist/public`
   - Node version: `18` or higher

3. **Deploy**
   - Click "Deploy site"
   - Your site will be available at a `.netlify.app` domain

## Features

Your deployed Instagram clone includes:

✅ **Photo Feed**: Browse posts from multiple users
✅ **Stories**: View user stories at the top
✅ **Like/Unlike**: Interactive heart animations
✅ **Create Posts**: Add new posts with images and captions
✅ **User Profiles**: View user details and their posts
✅ **Search**: Search functionality (UI ready)
✅ **Mobile-First**: Responsive design optimized for mobile

## Important Notes

**Data Storage**: This deployment uses in-memory storage for demo purposes. In a production app, you'd connect to a real database like:
- Firebase Firestore
- Supabase
- MongoDB Atlas
- PlanetScale

**Images**: Currently uses external image URLs. For production, you'd want to:
- Add image upload functionality
- Use services like Cloudinary or AWS S3
- Implement image optimization

## File Structure

```
netlify/
├── functions/           # Serverless API functions
│   ├── posts.js        # Handle posts API
│   ├── stories.js      # Handle stories API  
│   ├── users.js        # Handle users API
│   └── shared-storage.js # In-memory data storage
netlify.toml            # Netlify configuration
dist/                   # Built frontend files
```

## API Endpoints

The deployed app provides these API endpoints:

- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post
- `GET /api/stories` - Get all stories
- `GET /api/users/{username}` - Get user by username
- `POST /api/posts/{id}/like` - Toggle like on post
- `GET /api/posts/{id}/comments` - Get post comments
- `POST /api/posts/{id}/comments` - Add comment to post

## Customization

To customize your deployment:

1. **Styling**: Edit the CSS variables in `client/src/index.css`
2. **Features**: Add new components in `client/src/components/`
3. **API**: Extend the serverless functions in `netlify/functions/`
4. **Data**: Replace in-memory storage with a real database

Your Instagram clone is now ready for the world! 🚀