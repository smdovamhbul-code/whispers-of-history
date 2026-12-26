import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { logout } from "../store/authSlice";

export function Layout() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector((state: RootState) => state.auth.user);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate("/search");
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-parchment text-ink flex flex-col">
      <header className="max-w-6xl w-full mx-auto px-4 pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4">
          <p className="font-serif italic text-sm text-ink-muted text-center md:text-left">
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
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Axtarış..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink-muted"
              />
              <button type="submit" className="text-sm font-semibold pl-2 cursor-pointer">
                🔍
              </button>
            </div>
          </form>
        </div>

        <div className="border-y border-ink py-1 text-center text-xs tracking-[0.25em] uppercase text-ink-muted">
          № 01 &nbsp;|&nbsp; TARİXİN SƏHİFƏLƏRİ &nbsp;|&nbsp; 2026
        </div>

        <nav className="bg-ink text-parchment mt-2 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link to="/" className="hover:text-gold-accent transition">
              Ana səhifə
            </Link>

            <Link to="/search" className="hover:text-gold-accent transition">
              Axtarış
            </Link>

            <Link to="/history/napoleon" className="hover:text-gold-accent transition">
              Şəxsiyyətlər
            </Link>

            {user?.role === "admin" && (
              <Link to="/admin" className="hover:text-gold-accent transition">
                Admin
              </Link>
            )}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span>{user.name}</span>

                <button
                  onClick={handleLogout}
                  className="hover:text-gold-accent transition cursor-pointer"
                >
                  Çıxış
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-gold-accent transition">
                  Daxil ol
                </Link>

                <Link
                  to="/register"
                  className="bg-sepia text-paper px-3 py-1 text-xs uppercase tracking-wider hover:bg-sepia-dark transition"
                >
                  Qeydiyyat
                </Link>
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
            “Tarix yalnız keçmiş deyil, həm də gələcəyin yoludur.”
          </p>

          <p className="text-xs text-ink-muted mt-1">
            Whispers of History ©
          </p>
        </div>
      </footer>
    </div>
  );
}