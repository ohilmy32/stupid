# COMPLETE Step-by-Step Guide: Deploy Peter Sanders Website

## What You'll Do (Simple Version)
1. Create a free GitHub account (2 minutes)
2. Upload your website files (3 minutes)  
3. Turn on GitHub Pages (1 minute)
4. Visit your live website!

**Total time: ~6 minutes**

---

## STEP 1: Create a GitHub Account (if you don't have one)

1. Go to: https://github.com/signup
2. Enter your email address
3. Create a password
4. Choose a username (this will be in your website URL)
   - Example: if you choose "petersanders", your site will be at `petersanders.github.io`
5. Click through the verification
6. Click "Create account"

**Already have GitHub?** Skip to Step 2!

---

## STEP 2: Create a New Repository

1. Once logged into GitHub, click the **"+"** button in the top right corner
2. Click **"New repository"**

3. Fill in these details:
   - **Repository name:** Type exactly: `[your-username].github.io`
     - Replace `[your-username]` with YOUR GitHub username
     - Example: `petersanders.github.io`
     - ⚠️ IMPORTANT: Must be exactly `username.github.io` for it to work!
   
   - **Description:** (optional) "Peter Sanders Photography Website"
   
   - **Public:** Make sure "Public" is selected (not Private)
   
   - **Add a README:** Leave UNCHECKED (we'll add our own files)

4. Click the green **"Create repository"** button

---

## STEP 3: Upload Your Website Files

You should now see an empty repository. Follow these steps:

1. Look for the text that says: **"uploading an existing file"** (it's a link)
2. Click on **"uploading an existing file"**

3. You'll see a page with a drag-and-drop area

4. Open your **peter-sanders-deployment** folder (the one you extracted from the zip)

5. **Drag THESE FILES** onto the GitHub page:
   - ✅ index.html
   - ✅ App.jsx
   - ✅ netlify.toml (yes, even for GitHub Pages)
   
   **DO NOT drag:**
   - ❌ The folder itself
   - ❌ README.md or other docs (optional, but not needed)

6. Wait for the upload to complete (you'll see a green checkmark)

7. Scroll down to the bottom

8. In the commit message box, it says "Add files via upload" - leave it as is

9. Click the green **"Commit changes"** button

---

## STEP 4: Enable GitHub Pages

1. In your repository, click **"Settings"** (top menu, far right)

2. In the left sidebar, scroll down and click **"Pages"**

3. Under "Source", you'll see a dropdown that says "None"
   - Click the dropdown
   - Select **"main"** (or "master" if that's what you see)

4. Leave the folder as **"/ (root)"**

5. Click **"Save"**

6. You'll see a blue box that says "GitHub Pages source saved"

7. **WAIT 2-3 MINUTES** (GitHub needs time to build your site)

8. Refresh the page

9. At the top, you'll see a green box (or blue) that says:
   **"Your site is published at https://[your-username].github.io"**

---

## STEP 5: Visit Your Website!

1. Click the link in the green/blue box
   - OR type: `https://[your-username].github.io` in your browser

2. **What you should see:**
   - The Peter Sanders Photography website
   - Hero carousel at the top
   - Navigation menu
   - Featured books section
   - Collections grid
   - Footer

3. **If you see a blank page or "Loading...":**
   - Wait 5 more minutes (sometimes GitHub Pages is slow)
   - Hard refresh: Press `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
   - Clear your browser cache
   - Try in an incognito/private window

---

## Troubleshooting Common Issues

### Problem: "404 - Page Not Found"

**Cause:** Repository name is wrong

**Fix:**
1. Go to your repository Settings
2. Scroll to "Repository name"
3. Make sure it's exactly: `yourusername.github.io`
4. Change it if needed
5. Wait 2 minutes and try again

---

### Problem: Blank white page

**Cause:** Files didn't upload correctly

**Fix:**
1. Go to your repository
2. Check if you see: `index.html`, `App.jsx`, and `netlify.toml`
3. If missing, click "Add file" → "Upload files"
4. Upload the missing files
5. Commit changes
6. Wait 2 minutes

---

### Problem: Website shows code/text

**Cause:** Browsing a file directly instead of the website

**Fix:**
- Make sure you're visiting: `https://yourusername.github.io`
- NOT: `https://github.com/yourusername/...`

---

### Problem: Still not working after 10 minutes

**Options:**

1. **Check the Console for errors:**
   - Right-click on the blank page
   - Click "Inspect" or "Developer Tools"
   - Click "Console" tab
   - Take a screenshot of any red errors
   - Share with me

2. **Try the test page:**
   - Upload just the `test.html` file
   - Rename it to `index.html` (delete the old index.html first)
   - This will show if GitHub Pages itself is working

---

## After Your Site is Live

### How to Update Content

1. Go to your repository on GitHub
2. Click on `App.jsx`
3. Click the pencil icon (✏️) to edit
4. Make your changes
5. Scroll down and click "Commit changes"
6. Wait 1-2 minutes for the site to update

### How to Add Real Images

1. In your repository, click "Add file" → "Create new file"
2. Name it: `images/.gitkeep` (this creates an images folder)
3. Commit the file
4. Click "Upload files"
5. Upload your photos
6. In `App.jsx`, update the image paths:
   ```javascript
   image: "./images/your-photo.jpg"
   ```

### How to Use a Custom Domain

1. Buy a domain (like petersanders.com)
2. In GitHub Pages settings, add your custom domain
3. Follow the DNS instructions GitHub provides

---

## Quick Reference

**Your website URL:** `https://yourusername.github.io`

**To edit content:** 
- Go to: `github.com/yourusername/yourusername.github.io`
- Click on a file → Click pencil icon → Edit → Commit

**Need help?**
- GitHub Pages docs: https://pages.github.com/
- GitHub support: https://support.github.com/

---

## Checklist: Did Everything Work?

- [ ] I created a GitHub account
- [ ] I created a repository named `username.github.io`
- [ ] I uploaded index.html, App.jsx, and netlify.toml
- [ ] I enabled GitHub Pages in Settings → Pages
- [ ] I waited 3-5 minutes
- [ ] I can see my website at `https://username.github.io`

**If all checked:** Congratulations! Your site is live! 🎉

**If something's not checked:** Go back to that step or check troubleshooting above.

---

**Still stuck? Tell me:**
1. What's your GitHub username?
2. What URL are you visiting?
3. What do you see on the page (blank, error, code)?
4. Screenshot the browser console errors (F12 → Console)
