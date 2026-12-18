"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function SiteNav() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(
      document.documentElement.dataset.theme === "dark" ||
        (!document.documentElement.dataset.theme &&
          matchMedia("(prefers-color-scheme: dark)").matches),
    );
  }, []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
    setDark(next);
  }

  return (
    <header className="site-nav">
      <nav className="site-width nav-inner" aria-label="Main navigation">
        <Link href="/" className="wordmark">
          Chandan Kumar<span className="wordmark-dot">.</span>
        </Link>
        <div className="nav-links">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
            CV
          </Link>
          <Link
            href="/blog"
            aria-current={pathname.startsWith("/blog") ? "page" : undefined}
          >
            Blog
          </Link>
          <a href="https://github.com/modelpath-dev" className="nav-github">
            GitHub ↗
          </a>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
          >
            {dark ? (
              <Sun size={18} strokeWidth={1.5} />
            ) : (
              <Moon size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
