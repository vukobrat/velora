# Deployment Guide for Velora Properties

## Option 1: Deploy to Vercel (Recommended - Free & Easy)

Vercel is the best platform for Next.js applications and offers free hosting.

### Steps:

1. **Create a Vercel account:**
   - Go to https://vercel.com
   - Sign up with GitHub, GitLab, or email

2. **Install Vercel CLI (optional but recommended):**
   ```bash
   npm install -g vercel
   ```

3. **Deploy from your project:**
   ```bash
   cd /Users/wolf/code/velora
   vercel
   ```
   - Follow the prompts
   - When asked for your domain, enter: `veloraluxuryproperties.com`
   - Vercel will automatically configure everything

4. **Connect your domain:**
   - In Vercel dashboard, go to your project → Settings → Domains
   - Add `veloraluxuryproperties.com` and `www.veloraluxuryproperties.com`
   - Update your Namecheap DNS settings:
     - Add A record: `@` → Vercel IP (provided by Vercel)
     - Add CNAME: `www` → `cname.vercel-dns.com`

5. **Automatic deployments:**
   - Connect your GitHub repository to Vercel
   - Every push to main branch will auto-deploy

---

## Option 2: Static Export for Namecheap Shared Hosting

If you have Namecheap shared hosting (cPanel), you can export as static files.

### Steps:

1. **Update next.config.js for static export:**
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
       remotePatterns: [
         {
           protocol: 'https',
           hostname: 'images.unsplash.com',
         },
         {
           protocol: 'https',
           hostname: 'via.placeholder.com',
         },
       ],
     },
   }
   
   module.exports = nextConfig
   ```

2. **Build the static site:**
   ```bash
   npm run build
   ```
   This creates an `out` folder with all static files.

3. **Upload to Namecheap:**
   - Log into Namecheap cPanel
   - Go to File Manager
   - Navigate to `public_html` folder
   - Upload ALL contents from the `out` folder
   - Make sure `index.html` is in the root of `public_html`

4. **Configure domain:**
   - In Namecheap, point your domain to the hosting
   - Wait for DNS propagation (24-48 hours)

---

## Option 3: Namecheap VPS (If you have VPS hosting)

If you have Namecheap VPS, you can run Node.js directly.

### Steps:

1. **SSH into your VPS:**
   ```bash
   ssh your-username@your-server-ip
   ```

2. **Install Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Install PM2 (process manager):**
   ```bash
   sudo npm install -g pm2
   ```

4. **Upload your project:**
   - Use SFTP or Git to upload your project files
   - Or clone from GitHub if you have a repository

5. **Build and start:**
   ```bash
   cd /path/to/velora
   npm install
   npm run build
   pm2 start npm --name "velora" -- start
   pm2 save
   pm2 startup
   ```

6. **Set up Nginx reverse proxy:**
   ```bash
   sudo apt-get install nginx
   ```
   Create `/etc/nginx/sites-available/velora`:
   ```nginx
   server {
       listen 80;
       server_name veloraluxuryproperties.com www.veloraluxuryproperties.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   ```bash
   sudo ln -s /etc/nginx/sites-available/velora /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

7. **Set up SSL (Let's Encrypt):**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d veloraluxuryproperties.com -d www.veloraluxuryproperties.com
   ```

---

## Recommended: Vercel Deployment

**Why Vercel?**
- ✅ Free tier available
- ✅ Optimized for Next.js
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Easy domain connection
- ✅ Automatic deployments from Git
- ✅ No server management needed

**Quick Start:**
```bash
npm install -g vercel
cd /Users/wolf/code/velora
vercel
```

Then connect your domain in the Vercel dashboard.

---

## DNS Configuration

Regardless of which option you choose, update your Namecheap DNS:

### For Vercel:
- Type: A Record
- Host: @
- Value: 76.76.21.21 (or IP provided by Vercel)
- TTL: Automatic

- Type: CNAME
- Host: www
- Value: cname.vercel-dns.com
- TTL: Automatic

### For Namecheap Hosting:
- Point domain to Namecheap nameservers (provided in your hosting account)

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Namecheap Support: https://www.namecheap.com/support/

