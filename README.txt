মমিন মিল্লাত — Cloudflare Pages + Pages Functions + D1 + R2

এই ZIP GitHub repository-তে ফাইল আপলোড করে Cloudflare Pages-এর Git integration দিয়ে Deploy করার জন্য সাজানো। Cloudflare Dashboard-এর “Upload and deploy / Direct Upload” স্ক্রিনে এই প্রজেক্টটি সরাসরি ZIP হিসেবে আপলোড করবেন না। Pages Functions চালাতে Git integration বা Wrangler deploy পদ্ধতি ব্যবহার করতে হবে।

ফাইল:
- public/index.html : Public website
- public/admin.html : Admin login ও JSON content editor
- functions/api/* : login, content CRUD, admin session, image upload API
- functions/media/* : R2 ছবির public route
- schema.sql : D1 database table setup
- seed.sql : প্রাথমিক demo content

মোবাইল থেকে GitHub → Cloudflare Pages Deploy:
1. ZIP Extract করুন।
2. GitHub-এ নতুন repository তৈরি করুন।
3. Extract করা ফাইল ও ফোল্ডার repository-র root-এ আপলোড করুন। wrangler.toml নেই—এটি Pages Git deploy-এর জন্য প্রস্তুত।
4. Cloudflare Dashboard → Workers & Pages → Create application → Pages → Connect to Git নির্বাচন করুন।
5. GitHub repository বেছে নিন। Framework preset: None; Build command ফাঁকা রাখুন; Build output directory: public।
6. Deploy দিন।

Backend সেটআপ (Admin ও ছবি upload-এর জন্য আবশ্যক):
1. Cloudflare D1 Database তৈরি করুন; নাম দিতে পারেন momin-content-db।
2. D1 Console-এ schema.sql চালান, তারপর seed.sql চালান।
3. Pages project → Settings → Functions → D1 database bindings-এ Variable name DB দিয়ে আপনার database bind করুন।
4. Cloudflare R2 bucket তৈরি করুন; নাম দিতে পারেন momin-site-images।
5. Pages project-এর R2 bindings-এ Variable name IMAGES দিয়ে bucket bind করুন।
6. Pages project → Settings → Variables and Secrets-এ encrypted secret যোগ করুন:
   ADMIN_PASSWORD = শক্তিশালী admin password
   SESSION_SECRET = আলাদা দীর্ঘ random secret (কমপক্ষে 32 অক্ষর)
7. GitHub-এ commit/push করে redeploy করুন। এরপর /admin.html খুলে login করুন।

Admin ব্যবহার:
- Dropdown থেকে profile, education, career, family, services, manifesto, activities, wards, contact নির্বাচন করুন।
- JSON editor-এ তথ্য সম্পাদনা করে Save/Update দিন।
- Delete দিলে নির্বাচিত section মুছে যাবে।
- ছবি নির্বাচন করে Upload দিলে R2-তে আপলোড হবে। URL profile-এর photo ফিল্ডে বসিয়ে Save করুন।
- Public site /api/content থেকে সর্বশেষ তথ্য পড়বে।

সতর্কতা:
- Admin editor JSON-ভিত্তিক; JSON syntax ঠিক রাখতে হবে।
- D1 ও R2 binding এবং secrets ঠিকভাবে না দিলে Admin/API কাজ করবে না।
- ADMIN_PASSWORD বা SESSION_SECRET কখনো public HTML/JS-এ লিখবেন না।
- এই starter-এ rate limiting ও multiple admin account নেই; বাস্তব ব্যবহারের আগে নিরাপত্তা শক্ত করা দরকার।
- Seed data ডেমো; ব্যক্তিগত তথ্য প্রকাশের আগে যাচাই ও অনুমতি নিশ্চিত করুন।
