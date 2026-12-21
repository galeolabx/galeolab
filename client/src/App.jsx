import React from "react";
import {
  BrowserRouter,
  useLocation,
  Navigate,
  Routes,
  Route,
} from "react-router-dom";
import BaseLayout from "./components/layout/BaseLayout";
import Home from "./pages/Home/Home";
import Portal, { EmailAction } from "./pages/Portal";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import { pages, aliases, meta } from "./lib/seo";
function Head() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    const { title, description, url, robots } = meta(
      pathname.slice(1) || "home",
    );
    document.title = title;
    document.querySelector("link[rel=canonical]").href = url;
    for (const [key, value] of Object.entries({ title, description, url })) {
      document.querySelector('[property="og:' + key + '"]').content = value;
    }
    document.querySelector("[name=description]").content = description;
    document.querySelector("[name=robots]").content = robots;
  }, [pathname]);
  return null;
}
export default function App() {
  return (
    <BrowserRouter>
      <Head />
      <Routes>
        <Route path="/" element={<BaseLayout />}>
          <Route index element={<Home />} />
          {[
            "login",
            "signup",
            "forgot-password",
            "verify-email",
            "dashboard",
            "profile",
          ].map((path) => (
            <Route key={path} path={path} element={<Portal />} />
          ))}
          <Route
            path="update-password"
            element={<Navigate to="/forgot-password" replace />}
          />
          <Route path="auth/action" element={<EmailAction />} />
          <Route path="admin" element={<Admin />} />
          {Object.keys(pages)
            .filter((k) => k !== "home")
            .map((k) => (
              <Route key={k} path={k} element={<Home page={k} />} />
            ))}
          {Object.entries(aliases).map(([path, section]) => (
            <Route
              key={path}
              path={path}
              element={<Navigate to={"/" + section} replace />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
