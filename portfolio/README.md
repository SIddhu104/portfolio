# Portfolio with private admin

1. `npm install`
2. Copy `.env.example` to `.env.local`, then set `MONGODB_URI` and `ADMIN_SECRET` (`openssl rand -hex 32`).
3. Run `npm run dev`, open http://localhost:3000/admin/setup, and create the first admin account using `ADMIN_SECRET` as the setup key. This page can only create one account.
4. Open http://localhost:3000/admin and sign in to edit everything, upload your photo, resume and project thumbnails, then press Save changes.

Deploy: push to GitHub, import in Vercel, and add the same environment variables. Use MongoDB Atlas for MONGODB_URI.
