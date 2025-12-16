# Formspree Setup Guide

## Quick Setup (5 minutes)

### Step 1: Create a Formspree Account

1. Go to https://formspree.io
2. Click **Sign Up** (free account is sufficient)
3. Sign up with email or GitHub

### Step 2: Create a New Form

1. After logging in, click **"New Form"** or **"+"** button
2. Give it a name: "Velora Properties Contact Form"
3. Click **"Create Form"**

### Step 3: Get Your Form Endpoint

1. After creating the form, you'll see your form endpoint
2. It will look like: `https://formspree.io/f/YOUR_FORM_ID`
3. **Copy this URL** - you'll need it in the next step

### Step 4: Update Your Code

1. Open `/Users/wolf/code/velora/app/contact/page.tsx`
2. Find this line (around line 18):
   ```typescript
   const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'YOUR_FORMSPREE_ENDPOINT_HERE'
   ```
3. Replace `'YOUR_FORMSPREE_ENDPOINT_HERE'` with your Formspree URL:
   ```typescript
   const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/YOUR_FORM_ID'
   ```

### Step 5: Rebuild and Re-upload

1. Rebuild your site:
   ```bash
   cd /Users/wolf/code/velora
   npm run build
   ```

2. Upload the new files to your website:
   - Upload the new `contact.html` from the `out` folder
   - Or upload the entire `out` folder again (replace existing files)

### Step 6: Test the Form

1. Visit your contact page: `https://veloraluxuryproperties.com/contact`
2. Fill out and submit the form
3. Check your email - you should receive the form submission!

---

## Alternative: Using Environment Variable (Optional)

If you want to keep your Formspree endpoint private:

1. Create a `.env.local` file in your project root:
   ```
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
   ```

2. The code will automatically use this value

3. **Note:** For static export, environment variables need to be set at build time

---

## Formspree Free Plan Limits

- ✅ 50 submissions per month (free)
- ✅ Email notifications
- ✅ Spam protection
- ✅ Customizable email templates

**Upgrade options available if you need more submissions.**

---

## Troubleshooting

### Form not submitting?
- Check that you replaced `YOUR_FORMSPREE_ENDPOINT_HERE` with your actual Formspree URL
- Make sure you rebuilt the site after making changes
- Check browser console for errors

### Not receiving emails?
- Check your Formspree dashboard for submissions
- Verify your email in Formspree settings
- Check spam folder

### Need help?
- Formspree Docs: https://help.formspree.io
- Formspree Support: support@formspree.io

---

## After Setup

Once your form is working:
1. Test it from your live website
2. Check that emails are being received
3. Customize the email template in Formspree dashboard (optional)
4. Set up email notifications for new submissions

Your contact form will now send emails directly to your inbox! 📧

