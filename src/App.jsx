import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// The editor brings the map library with it, so it only loads when someone opens it.
const FakerPage = lazy(() => import("./pages/FakerPage.jsx"));
const ToSPage = lazy(() => import("./pages/ToSPage.jsx"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Braces matter: scrollTo can return a promise, which React would treat as a cleanup function.
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<p className="p-6 font-semibold">Loading…</p>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/faker" element={<FakerPage />} />
          <Route path="/termsofservice" element={<ToSPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
