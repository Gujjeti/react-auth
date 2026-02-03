# React Auth – Learn how authentication works

A small, **scalable** React app with **authentication** so you can see how login, protected routes, and auth state work in one place.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Try:

- **Home** – public; shows Login/Register or “Go to Dashboard” when signed in
- **Log in** – any email, password: `password` (mock auth)
- **Register** – create a “user” (stored in `localStorage`)
- **Dashboard** – protected; redirects to Login if not signed in

## How it’s built (scalable structure)

```
src/
├── components/       # Reusable UI
│   ├── Layout.jsx    # Nav + outlet for pages
│   └── ProtectedRoute.jsx   # Redirects to /login when not authenticated
├── contexts/
│   └── AuthContext.jsx      # Global auth state + login/register/logout
├── hooks/
│   └── useAuth.js    # useAuth() – use this in any component
├── lib/
│   └── auth.js       # Mock API (localStorage). Replace with real API later.
├── pages/            # Route-level components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Dashboard.jsx
├── App.jsx           # Router + AuthProvider + routes
└── main.jsx
```

### Concepts to learn

1. **Auth context** – One place for `user`, `loading`, `login`, `register`, `logout`. Any component can `useAuth()`.
2. **Protected routes** – `<ProtectedRoute>` checks `user`; if missing, redirects to `/login` and saves `location` so you can send the user back after login.
3. **Mock auth** – `src/lib/auth.js` uses `localStorage` and fake delay. To use a real backend, replace the functions with `fetch('/api/login', …)` (or your API) and keep the same interface (`login(email, password)` returns user, etc.).
4. **Persistence** – On load, `AuthContext` reads from `localStorage` so refresh keeps you “logged in” until you call `logout`.

### Making it scale

- Add more pages under `pages/` and new `<Route>` entries in `App.jsx`.
- Add more contexts (e.g. `ThemeContext`, `DataContext`) in `contexts/`.
- Swap `src/lib/auth.js` for a real API client (e.g. `src/api/auth.js` that calls your backend).
- Add role-based access by storing `user.role` and checking it in `ProtectedRoute` or in a new `RequireRole` component.

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build
