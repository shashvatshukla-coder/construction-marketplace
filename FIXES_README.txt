Construction Marketplace fixes applied

1. Fixed blank white React page by importing createRoot from react-dom/client in src/main.jsx.
2. Matched frontend registration endpoints with backend:
   POST /api/auth/register/customer
   POST /api/auth/register/seller
3. Added seller role and seller application fields to MongoDB User model.
4. Added seller approval flow.
5. Added /api/seller/profile route.
6. Added owner stats, pending sellers, and seller approval routes.
7. Improved backend startup and CORS for Vite on ports localhost:5173 and 127.0.0.1:5173.
8. Fixed OwnerDashboard field names to match MongoDB/Mongoose data.

IMPORTANT:
- Your real backend/.env was intentionally NOT included in this fixed ZIP.
- Keep your existing backend/.env in your local project.
- Do not upload .env to GitHub.

Run frontend:
  npm install
  npm run dev

Run backend in a second terminal:
  cd backend
  npm install
  npm run dev

Frontend: http://localhost:5173
Backend:  http://localhost:5000
