# Server Cache Fix - Destinations Page Not Updating

## Problem
You uploaded the new `destinations.html` file but the page still shows old content, even after clearing browser cache.

## Solution: Clear LiteSpeed Cache

Your server uses **LiteSpeed Web Server** (as shown in the 404 page). LiteSpeed has server-side caching that needs to be cleared.

### Method 1: Clear LiteSpeed Cache in cPanel

1. **Log into cPanel**
2. **Find "LiteSpeed Cache" or "LSCache"** in the cPanel dashboard
3. **Click on it**
4. **Click "Purge All"** or **"Clear Cache"**
5. **Wait 1-2 minutes**
6. **Test your website again**

### Method 2: Clear Cache via File Manager

1. **In cPanel File Manager**, go to `public_html`
2. **Look for a folder named `lscache`** (might be in root or public_html)
3. **Delete all contents** of the `lscache` folder (or the folder itself)
4. **Wait 1-2 minutes**
5. **Test your website**

### Method 3: Verify File Was Uploaded Correctly

1. **In File Manager**, check `destinations.html`:
   - Right-click → **View** or **Edit**
   - Search for: "Investment opportunities in emerging developments"
   - If you find it, the file is correct
   - If you find "Historic estates and countryside properties", the old file is still there

2. **If old file is there:**
   - Delete `destinations.html`
   - Upload the new one from: `/Users/wolf/code/velora/out/destinations.html`
   - Make sure to **replace** when prompted

### Method 4: Add Cache-Busting Parameter

Temporarily test with a cache-busting parameter:
- Visit: `veloraluxuryproperties.com/destinations?v=2`
- This forces the browser to bypass cache

---

## Quick Checklist

- [ ] Cleared LiteSpeed cache in cPanel
- [ ] Verified `destinations.html` file size is ~28 KB (new file)
- [ ] Verified file contains "Investment opportunities in emerging developments"
- [ ] Verified file does NOT contain "Historic estates and countryside properties"
- [ ] Waited 2-3 minutes after clearing cache
- [ ] Tested in incognito mode

---

## File Verification

**New file should have:**
- Size: ~28 KB
- Contains: "Investment opportunities in emerging developments"
- Contains: "Opportunities for investment in resort and development projects" (Montenegro)
- Contains: "Iconic properties on the islands" (Greece)
- Does NOT contain: "Historic estates and countryside properties"

**Old file would have:**
- Contains: "Historic estates and countryside properties"
- Contains: "Iconic properties in Santorini and Mykonos"

---

## Still Not Working?

1. **Check file timestamp** in File Manager - should be recent (Today)
2. **Delete the file completely** and upload fresh
3. **Contact Namecheap support** to clear server cache
4. **Wait 5-10 minutes** - sometimes cache takes time to clear

The file you built is correct - this is definitely a server-side caching issue!


