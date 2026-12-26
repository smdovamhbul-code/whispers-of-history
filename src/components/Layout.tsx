import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

export function Layout() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="min-h-screen bg-parchment text-ink flex flex-col">
      <header className="max-w-6xl w-full mx-auto px-4 pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4">
          <p className="font-serif italic text-sm text-ink-muted">
            "The stories time almost forgot."
          </p>

          <Link to="/" className="text-center">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-wider uppercase text-ink">
              WHISPERS OF HISTORY
            </h1>
          </Link>

          <form onSubmit={handleSearch} className="w-full md:w-56">
            <div className="flex border border-ink bg-paper px-3 py-1.5">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="AxtarÄ±ÅŸ..."
                className="w-full bg-transparent text-sm outline-none"
              />
              <button type="submit">ğŸ”</button>
            </div>
          </form>
        </div>

        <div className="border-y border-ink py-1 text-center text-xs tracking-[0.25em] uppercase text-ink-muted">
          â„– 01 | TARÄ°XÄ°N SÆHÄ°FÆLÆRÄ° | 2026
        </div>

        <nav className="bg-ink text-parchment mt-2 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link to="/">Ana sÉ™hifÉ™</Link>
            <Link to="/search">AxtarÄ±ÅŸ</Link>

            {user?.role === "admin" && (
              <>
                <Link to="/admin">Admin</Link>
                <Link to="/admin/users">Ä°stifadÉ™Ã§ilÉ™r</Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <Link to="/profile">Profil</Link>
            ) : (
              <>
                <Link to="/login">Daxil ol</Link>
                <Link to="/register">Qeydiyyat</Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 py-6 flex-1">
        <Outlet />
      </main>

      <footer className="max-w-6xl w-full mx-auto px-4 pb-8 pt-4">
        <div className="border-t-2 border-ink pt-4 text-center">
          <p className="font-serif italic text-lg text-ink">
            â€œTarix yalnÄ±z keÃ§miÅŸ deyil, hÉ™m dÉ™ gÉ™lÉ™cÉ™yin yoludur.â€
          </p>
          <p className="text-xs text-ink-muted mt-1">Whispers of History Â©</p>
        </div>
      </footer>
    </div>
  );
}
