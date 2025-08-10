# Fix Netlify 404 Error - Quick Solution

You're getting a "Page not found" error because of a configuration mismatch. Here's how to fix it:

## Option 1: Update Build Settings in Netlify Dashboard

1. Go to your Netlify site dashboard
2. Click "Site settings" → "Build & deploy"
3. In "Build settings", click "Edit settings"
4. Change these values:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist/public` (not just `dist`)
5. Click "Save"
6. Go to "Deploys" and click "Trigger deploy" → "Deploy site"

## Option 2: Redeploy with Updated Files

1. Pull the latest changes from this Replit (includes fixed netlify.toml)
2. Push to your Git repository again
3. Netlify will auto-deploy with the correct settings

## Option 3: Manual Deploy

If the above doesn't work:

1. Run `npm run build` in your terminal
2. Go to Netlify dashboard → "Deploys" 
3. Drag and drop the `dist/public` folder directly onto the deploy area
4. Wait for deployment to complete

## Verify It's Working

After deployment, your site should show:
- Instagram-style interface
- Photo feed with posts
- Stories at the top
- Working like/unlike buttons
- Mobile-responsive design

## Common Issues & Solutions

**Still getting 404?**
- Check that `netlify.toml`, `_redirects`, and `_headers` files are in your Git repository
- Verify the `netlify/functions/` folder exists

**Functions not working?**
- Make sure all files in `netlify/functions/` were committed to Git
- Check build logs for any errors

**Build failing?**
- Verify Node.js version is 18 or higher
- Check that all dependencies are in your `package.json`

Your Instagram clone should work perfectly once the build directory is corrected!