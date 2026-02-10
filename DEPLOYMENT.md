# Deploying Your Valentine Website to GitHub & Netlify 🚀

## Part 1: Push to GitHub

### Step 1: Check Git Status
```bash
git status
```

### Step 2: Stage All Your Changes
```bash
git add .
```

### Step 3: Commit Your Changes
```bash
git commit -m "Personalized Valentine website with romantic design and response tracking"
```

### Step 4: Create a New GitHub Repository
1. Go to [github.com](https://github.com)
2. Click the **"+"** icon (top right) → **"New repository"**
3. **Repository name**: `my-valentine-website` (or any name you like)
4. **Description**: "A romantic Valentine's Day website 💕"
5. Keep it **Public** (or Private if you prefer)
6. **DO NOT** check "Initialize with README" (you already have one)
7. Click **"Create repository"**

### Step 5: Connect Your Local Project to GitHub
GitHub will show you commands. Use these (replace `YOUR_USERNAME` with your actual GitHub username):

```bash
git remote add origin https://github.com/YOUR_USERNAME/my-valentine-website.git
git branch -M main
git push -u origin main
```

✅ **Your code is now on GitHub!**

---

## Part 2: Deploy to Netlify

### Step 6: Build Your Project First
```bash
pnpm run build
```

This creates the `dist` folder with your production-ready website.

### Step 7: Sign Up / Log In to Netlify
1. Go to [netlify.com](https://www.netlify.com/)
2. Click **"Sign up"** (or **"Log in"** if you have an account)
3. Choose **"Sign up with GitHub"** (easiest option)
4. Authorize Netlify to access your GitHub

### Step 8: Deploy from GitHub
1. Once logged in, click **"Add new site"** → **"Import an existing project"**
2. Click **"Deploy with GitHub"**
3. Authorize Netlify if prompted
4. **Search** for your repository: `my-valentine-website`
5. Click on it to select it

### Step 9: Configure Build Settings
Netlify should auto-detect these settings, but verify:

- **Branch to deploy**: `main`
- **Build command**: `pnpm run build`
- **Publish directory**: `dist`

> [!IMPORTANT]
> If you see `npm` instead of `pnpm`, change it to `pnpm run build`

### Step 10: Deploy!
1. Click **"Deploy site"**
2. Wait 1-2 minutes for the build to complete
3. You'll see **"Site is live"** with a random URL like: `random-name-123.netlify.app`

### Step 11: Customize Your URL (Optional)
1. Click **"Site settings"**
2. Click **"Change site name"**
3. Enter a custom name like: `my-valentine-2026`
4. Your URL becomes: `my-valentine-2026.netlify.app`

✅ **Your website is now live!**

---

## Quick Deploy Commands (All in One)

If you haven't pushed to GitHub yet, run these commands in order:

```bash
# 1. Stage all changes
git add .

# 2. Commit changes
git commit -m "Personalized Valentine website"

# 3. Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/my-valentine-website.git

# 4. Push to GitHub
git branch -M main
git push -u origin main
```

Then follow **Part 2** above to deploy on Netlify.

---

## Troubleshooting

### Issue: "Blank page on Netlify"
**Solution**: I already fixed this! The `vite.config.ts` now has `base: "/"` instead of the GitHub Pages path.

### Issue: "git remote already exists"
**Solution**: Remove the old remote first:
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/my-valentine-website.git
```

### Issue: "pnpm not found on Netlify"
**Solution**: 
1. In Netlify dashboard, go to **Site settings** → **Build & deploy** → **Environment**
2. Add environment variable:
   - **Key**: `NPM_FLAGS`
   - **Value**: `--legacy-peer-deps`
3. Or change build command to: `npm run build` (Netlify supports npm by default)

### Issue: "Need to update after changes"
**Solution**: Just push to GitHub again:
```bash
git add .
git commit -m "Updated website"
git push
```
Netlify will automatically rebuild and redeploy! 🎉

---

## Testing Your Live Site

Once deployed, test these features:
1. ✅ Gradient background and floating hearts visible
2. ✅ Click "No" multiple times - custom phrases appear
3. ✅ Click "Yes" - success message shows
4. ✅ Open DevTools (F12) → Console - see "SHE SAID YES!" message
5. ✅ Check Application → Local Storage - see `valentine_response` data

---

## Sharing the Link

Send her the Netlify URL:
- Example: `https://my-valentine-2026.netlify.app`
- Or use a custom domain if you have one!

**Pro tip**: You can also buy a custom domain like `willyoubemyvalentine.com` and connect it to Netlify for $10-15/year! 💕
