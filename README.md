# The Public Affairs (TPA) - National Media & Public Affairs Platform

An independent, national-oriented media and public affairs platform connecting journalism, governance, policy, law, economy, and business across India.

---

## 🚀 1. Start on Localhost

This project runs as a fast, clean-URL static web application powered by a built-in zero-dependency Node.js server.

```bash
npm start
```

- **Main Website:** [http://localhost:3000](http://localhost:3000)
- **Editorial Admin Portal:** [http://localhost:3000/admin](http://localhost:3000/admin)

*(Clean URLs like `/about`, `/admin`, `/write-for-us`, `/press-release`, etc. are automatically resolved).*

---

## 🔐 2. Admin Portal & Password Protection

- **URL:** [http://localhost:3000/admin](http://localhost:3000/admin)
- **Default Master Admin Email:** `admin@thepublicaffairs.com`
- **Default Master Admin Passcode:** `admin12345` *(Configurable in `assets/js/config.js`)*
- **Dual Protection:** The admin portal supports both Supabase Auth credentials and the master admin passcode, so you can always log in immediately without lock-out.

### Admin Dashboard Capabilities:
- **Instant Submissions Queue:** View articles, pitches, press releases, membership applications, careers, and inquiries at a glance.
- **Search & Filter:** Instant search by submitter name, email, organisation, headline, or keywords. Filter by submission type and review status (`new`, `reviewed`, `approved`, `rejected`).
- **Detail Review Drawer:** Click any submission row to view the full text, author bio, Google Doc draft link, and contact details.
- **1-Click Reply by Email:** Directly email the author with pre-filled subject and recipient.
- **CSV Export:** 1-click download of all submissions.
- **Post CMS:** Write and publish stories, news updates, and press releases to the live site.
- **Supabase Cloud Sync:** 1-click button to synchronize local submissions to the Supabase cloud database.

---

## 🗄️ 3. Supabase Cloud Database Connection

Your Supabase project is pre-configured in `assets/js/config.js`:
- **Supabase Project URL:** `https://naboywgusouaxwmwlymb.supabase.co`
- **Publishable / Anon Key:** `sb_publishable_tgeNehZ2oQTuUvmw0nAybQ_I1IRMd1n`

### To Activate Supabase Cloud Tables (1-Minute Setup):
1. Log in to your [Supabase Dashboard](https://supabase.com/dashboard/project/naboywgusouaxwmwlymb/sql).
2. Open the **SQL Editor** tab.
3. Open `supabase/schema.sql` (or click **"View / Copy Supabase SQL"** inside your `/admin` dashboard).
4. Paste the SQL script and click **Run**.
5. Done! The tables (`admins`, `submissions`, `posts`) and Row Level Security policies are active.

> **Resilient Local Buffer:** While Supabase tables are being initialized, all submissions are safely stored in browser storage, so no user submissions are ever lost!

---

## 📰 4. Contributor Publishing (Similar to The Post India)

- **Contributor Portal:** `/write-for-us`
- **4-Step Process:** Draft, Submit, 48–72 hr Editorial Review, National Publication.
- **Editorial Email:** `editor@thepublicaffairs.com`

---

## 🎨 5. Theme Settings

- **Default Theme:** Light Mode (Warm editorial canvas, midnight navy ink, saffron gold accents).
- **Dark Mode:** Deep charcoal navy and golden glow, toggled via the theme button and saved to `localStorage`.
