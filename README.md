ANOINTEDHUB - VERCEL VERSION
HOW TO DEPLOY ON VERCEL (2 ways):
WAY 1 - Drag & Drop (easiest):
1. Go to vercel.com -> Add New -> Project -> Import (or Deploy)
2. Drag this UNZIPPED folder into Vercel, OR use Vercel CLI: npm i -g vercel, then 'vercel' in this folder.
3. After deploy, go to Project -> Settings -> Environment Variables, add:
NVIDIA_API_KEY_1, NVIDIA_API_KEY_2, NVIDIA_API_KEY_3,
POCKETFI_BUSINESS_ID, POCKETFI_SECRET, JWT_SECRET,
ADMIN_EMAIL, ADMIN_PASSWORD
4. Deployments -> Redeploy.
WAY 2 - GitHub:
Push this folder to GitHub, then Vercel -> Import Git Repository.
TEST: /api/health should show nvidiaKeysConfigured: 3
Admin hidden: YOUR-SITE.vercel.app/?admin=1
Admin login: ADMIN_EMAIL + ADMIN_PASSWORD from Vercel Env Vars.
