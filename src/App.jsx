import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { useAuth } from "./lib/auth";
import { Spinner } from "./components/UI";

const Packages = lazy(() => import("./pages/Packages"));
const PackageDetail = lazy(() => import("./pages/PackageDetail"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Book = lazy(() => import("./pages/Book"));
const Help = lazy(() => import("./pages/Help"));
const Login = lazy(() => import("./pages/Auth").then((m) => ({ default: m.Login })));
const Register = lazy(() =>
  import("./pages/Auth").then((m) => ({ default: m.Register }))
);
const Account = lazy(() => import("./pages/Account"));
const Admin = lazy(() => import("./pages/Admin"));

function Guard({ admin, children }) {
  const { user, isAdmin, loading } = useAuth();
  const loc = useLocation();
  if (loading) return <Spinner />;
  if (!user)
    return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  if (admin && !isAdmin) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="packages" element={<Packages />} />
          <Route path="packages/:slug" element={<PackageDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="book" element={<Book />} />
          <Route path="help" element={<Help />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route
            path="account"
            element={
              <Guard>
                <Account />
              </Guard>
            }
          />
          <Route
            path="admin"
            element={
              <Guard admin>
                <Admin />
              </Guard>
            }
          />
          <Route
            path="*"
            element={
              <div className="container-x py-24 text-center">
                <h1 className="text-3xl font-bold">Page not found</h1>
              </div>
            }
          />
        </Route>
      </Routes>
    </Suspense>
  );
}