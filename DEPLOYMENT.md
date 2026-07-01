# Deploying Aether to Vercel

Follow these steps to deploy **Aether** (React Frontend + Express API Backend) to Vercel in under 2 minutes so you can share it with your staff.

---

## Step 1: Upload to GitHub

1. Open your terminal in the `aether-saas` folder.
2. Initialize git and commit the files:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   ```
3. Go to [GitHub](https://github.com), create a new repository, copy the remote URL commands, and run them:
   ```bash
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git branch -M main
   git push -u origin main
   ```

---

## Step 2: Connect to Vercel

1. Log in to your [Vercel Dashboard](https://vercel.com).
2. Click **Add New** -> **Project**.
3. Import your `aether-saas` repository from GitHub.
4. Vercel will automatically detect the configuration in `vercel.json` and prepare:
   - **Framework Preset**: Vite (detected automatically)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Backend API**: `api/index.js` (compiled automatically as a Vercel Serverless Function)

---

## Step 3: Add Environment Variables (Optional)

To enable real email dispatches using Resend when your staff tests the demo booking form:
1. Go to the **Environment Variables** section in your Vercel project configuration page.
2. Add the following keys:
   - `RESEND_API_KEY`: Your live Resend API key (from https://resend.com)
   - `ADMIN_EMAIL`: Your email address to receive notifications (e.g. `you@company.com`)
3. Click **Deploy**.

---

## Step 4: Share with Your Staff!

Once the build finishes (takes ~15 seconds), Vercel will provide a **Production URL** (e.g. `https://aether-saas.vercel.app`).
- Copy the link and send it to your staff.
- They will be able to load the marketing site, book live demos from the chatbot, and check the admin panel database to see their bookings persist during their session!
