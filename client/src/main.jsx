import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";
import { pages, aliases, accounts } from "./lib/seo";
const { hash, pathname, search } = window.location;
const legacy = hash.replace(/^#\/?#?/, "").replace(/\/$/, "");
const known = [...Object.keys(pages), ...Object.keys(aliases), ...accounts];
let route = pathname.replace(/\/+$/, "") || "/";
if (known.includes(legacy)) route = "/" + legacy;
if (new URLSearchParams(search).has("oobCode")) route = "/auth/action";
if ((route !== pathname || hash) && !route.startsWith("//"))
  window.history.replaceState(null, "", route + search);
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
