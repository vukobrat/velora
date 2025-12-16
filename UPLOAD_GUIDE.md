# Upload Guide - Velora Properties Website

## Quick Upload Instructions

Your website is ready in a compressed ZIP file: `velora-website.zip`

---

## Step-by-Step Upload Instructions

### Step 1: Access Namecheap cPanel

1. Log into your Namecheap account
2. Go to **Hosting List** → Select your hosting account
3. Click **Manage** → **cPanel** (or access cPanel directly)

### Step 2: Open File Manager

1. In cPanel, find and click **File Manager**
2. Navigate to the `public_html` folder
   - This is your website's root directory
   - Make sure you're in `public_html` (not a subfolder)

### Step 3: Upload the ZIP File

1. Click the **Upload** button at the top of File Manager
2. Click **Select File** or drag and drop
3. Navigate to: `/Users/wolf/code/velora/velora-website.zip`
4. Select the file and click **Open**
5. Wait for the upload to complete (you'll see a progress bar)
6. Click **Go Back** to return to File Manager

### Step 4: Extract the ZIP File

1. In File Manager, you should now see `velora-website.zip` in the `public_html` folder
2. **Right-click** on `velora-website.zip`
3. Select **Extract** or **Extract Here**
4. Wait for extraction to complete
5. This will create an `out` folder with all your website files

### Step 5: Move Files to Root

**Important:** The files need to be in `public_html`, not in `public_html/out`

1. Open the `out` folder (double-click it)
2. **Select ALL files and folders** inside:
   - Click **Select All** button, OR
   - Press `Ctrl+A` (Windows) or `Cmd+A` (Mac)
3. Click **Move** button
4. Navigate **up one level** to `public_html`:
   - Click **↑ Up One Level** button, OR
   - Change the path to `public_html` and click **Go**
5. Click **Move Here** or confirm the move
6. All files should now be in `public_html`

### Step 6: Clean Up

1. Delete the empty `out` folder:
   - Select the `out` folder
   - Click **Delete**
2. Delete the ZIP file (optional):
   - Select `velora-website.zip`
   - Click **Delete**

### Step 7: Verify Upload

Your `public_html` folder should now contain:
- ✅ `index.html` (your homepage)
- ✅ `_next/` folder (JavaScript, CSS, and assets)
- ✅ `serbia.jpg`, `montenegro.jpg`, `greece.webp`, `dubai.jpeg` (destination images)
- ✅ Other HTML files: `about.html`, `services.html`, `destinations.html`, `contact.html`, etc.

**Important:** Make sure `index.html` is directly in `public_html`, not in a subfolder.

---

## Test Your Website

1. Visit your website: `https://veloraluxuryproperties.com`
2. Test all pages:
   - Home: `https://veloraluxuryproperties.com/`
   - About: `https://veloraluxuryproperties.com/about`
   - Services: `https://veloraluxuryproperties.com/services`
   - Destinations: `https://veloraluxuryproperties.com/destinations`
   - Contact: `https://veloraluxuryproperties.com/contact`

---

## Troubleshooting

### Images not loading?
- Make sure all image files (`serbia.jpg`, `montenegro.jpg`, `greece.webp`, `dubai.jpeg`) are in `public_html` root
- Check that the `_next` folder uploaded completely
- Clear your browser cache

### 404 errors on pages?
- Verify all HTML files are in `public_html` root
- Make sure `_next` folder is present
- Check file permissions (should be 644 for files, 755 for folders)

### CSS/JavaScript not working?
- Ensure `_next` folder uploaded completely
- Check that all files in `_next` folder are present
- Clear browser cache

### Contact form not working?
- The form is configured with Formspree endpoint: `https://formspree.io/f/xblnazge`
- Test by submitting the form and checking your email

---

## File Structure After Upload

```
public_html/
├── index.html          ← Homepage
├── about.html
├── services.html
├── destinations.html
├── contact.html
├── privacy.html
├── disclaimer.html
├── 404.html
├── serbia.jpg          ← Destination images
├── montenegro.jpg
├── greece.webp
├── dubai.jpeg
└── _next/              ← JavaScript, CSS, and assets
    ├── static/
    └── ...
```

---

## Quick Reference

**ZIP File Location:** `/Users/wolf/code/velora/velora-website.zip`

**Upload to:** `public_html` folder in Namecheap cPanel

**After extraction:** Move all files from `out` folder to `public_html` root

**Website URL:** `https://veloraluxuryproperties.com`

---

## Need Help?

- Namecheap Support: https://www.namecheap.com/support/
- File Manager Guide: https://www.namecheap.com/support/knowledgebase/article.aspx/585/11/how-to-use-file-manager-in-cpanel/

Your website is ready to upload! 🚀

