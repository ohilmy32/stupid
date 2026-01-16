# Peter Sanders Website - Netlify Deployment Guide

This guide will walk you through deploying your Peter Sanders Photography website to Netlify.

## What You Need

- A GitHub account (free: https://github.com/signup)
- A Netlify account (free: https://app.netlify.com/signup)
- The React .tsx file Claude created for you

## Step 1: Prepare Your Website Files

Since your website is a single React component, we need to set it up as a proper website project:

1. **Create a new folder** on your computer called `peter-sanders-website`

2. **Inside that folder, create these files:**

### File 1: `index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Peter Sanders Photography</title>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel" src="App.jsx"></script>
  <script type="text/babel">
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<PeterSandersWebsite />);
  </script>
</body>
</html>
```

### File 2: `App.jsx`
- Copy the entire contents of the `.tsx` file Claude created
- Paste it into this file
- Save it as `App.jsx`

### File 3: `netlify.toml`
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Step 2: Upload to GitHub

### Option A: Using GitHub Desktop (Recommended)

1. Download and install GitHub Desktop: https://desktop.github.com/
2. Open GitHub Desktop and sign in
3. Click **"Create New Repository"**
   - Repository name: `peter-sanders-website`
   - Local path: Choose your `peter-sanders-website` folder
   - Click **"Create Repository"**
4. GitHub Desktop will show your files
5. Add a commit message like "Initial website files"
6. Click **"Commit to main"**
7. Click **"Publish repository"**
   - Choose Public or Private
   - Click **"Publish Repository"**

### Option B: Using GitHub Web Interface

1. Go to https://github.com/new
2. Repository name: `peter-sanders-website`
3. Click **"Create repository"**
4. Drag and drop all three files (index.html, App.jsx, netlify.toml) into the repository
5. Add commit message: "Initial website files"
6. Click **"Commit changes"**

## Step 3: Deploy to Netlify

1. Go to https://app.netlify.com/
2. Sign in or create a free account
3. Click **"Add new site"** → **"Import an existing project"**
4. Click **"GitHub"**
   - Authorize Netlify to access GitHub if prompted
5. Find and click your `peter-sanders-website` repository
6. Configure settings:
   - Build command: (leave empty)
   - Publish directory: `/` or leave empty
7. Click **"Deploy site"**

**Your site is now live!** 🎉

Netlify will give you a URL like: `random-name-123.netlify.app`

## Step 4: Customize Your Site URL (Optional)

1. In your Netlify dashboard, click **"Site settings"**
2. Click **"Change site name"**
3. Enter a new name like: `peter-sanders-photography`
4. Your new URL will be: `peter-sanders-photography.netlify.app`

## Step 5: Add a Custom Domain (Optional)

If you own a domain (like `petersanders.com`):

1. In Netlify, go to **"Domain management"**
2. Click **"Add custom domain"**
3. Enter your domain name
4. Follow the DNS instructions to point your domain to Netlify

## Updating Your Website Later

When you want to make changes:

1. Edit your `App.jsx` file on your computer
2. Save the changes
3. In GitHub Desktop:
   - Write a commit message (e.g., "Updated shop page")
   - Click "Commit to main"
   - Click "Push origin"
4. Netlify will automatically detect the change and redeploy (takes ~1 minute)

## Adding Real Images

To replace the placeholder images:

1. Create an `images` folder in your project
2. Add your photos to this folder
3. Update the `image` and `hoverImage` properties in the products array:
   ```javascript
   image: "./images/book1-cover.jpg"
   hoverImage: "./images/book1-inside.jpg"
   ```
4. Commit and push the changes to GitHub

## Troubleshooting

### Site shows errors or blank page
- Check browser console (F12) for errors
- Make sure all three files (index.html, App.jsx, netlify.toml) are in the repository
- Try a hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

### Changes not showing up
- Wait 1-2 minutes after pushing to GitHub
- Netlify needs time to rebuild and deploy
- Clear browser cache

### Tailwind styles not working
- Make sure the Tailwind CDN script is in index.html
- Check that classes are spelled correctly

## Need Help?

- Netlify Documentation: https://docs.netlify.com/
- Netlify Community: https://answers.netlify.com/
- GitHub Desktop Help: https://docs.github.com/en/desktop

---

**That's it!** Your website is now live and accessible to anyone with the URL. 🚀
