import { useSelector, useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import type { RootState, AppDispatch } from "../store/store";
import { logout } from "../store/authSlice";
export default function ProfilePage() {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-ink-muted mb-2">
          Whispers of History
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-ink">
          Şəxsi kabinet
        </h2>
        <p className="text-ink-muted mt-2 italic">
          Hesab məlumatlarınız və şəxsi profiliniz
        </p>
      </div>
      <div className="bg-paper border-2 border-border-vintage shadow-md">
        <div className="bg-ink px-6 py-8 text-center">
          <div className="w-24 h-24 mx-auto rounded-full border-4 border-parchment bg-paper text-ink flex items-center justify-center text-4xl font-serif font-bold shadow-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h3 className="text-2xl font-serif font-bold text-parchment mt-4">
            {user.name}
          </h3>
          <p className="text-parchment/70 text-sm mt-1">
            {user.email}
          </p>
          <span className="inline-block mt-4 px-4 py-1 border border-parchment/50 rounded-full text-xs tracking-widest uppercase text-parchment">
            {user.role === "admin" ? "Administrator" : "İstifadəçi"}
          </span>
        </div>
        <div className="p-6 sm:p-8">
          <h4 className="text-xl font-serif font-bold text-ink border-b border-border-vintage pb-3 mb-5">
            Hesab məlumatları
          </h4>
          <div className="space-y-4">
            <div className="bg-parchment p-4 border border-border-vintage">
              <p className="text-xs uppercase tracking-widest text-ink-muted mb-1">
                Ad və soyad
              </p>
              <p className="text-lg font-semibold text-ink">{user.name}</p>
            </div>
            <div className="bg-parchment p-4 border border-border-vintage">
              <p className="text-xs uppercase tracking-widest text-ink-muted mb-1">
                E-poçt ünvanı
              </p>
              <p className="text-lg font-semibold text-ink break-all">
                {user.email}
              </p>
            </div>
            <div className="bg-parchment p-4 border border-border-vintage flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-ink-muted mb-1">
                  Hesab statusu
                </p>
                <p className="text-lg font-semibold text-ink">Aktiv</p>
              </div>
              <span className="w-3 h-3 rounded-full bg-green-600" />
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border-vintage flex justify-center">
            <button
              onClick={handleLogout}
              className="px-8 py-3 bg-ink text-parchment hover:bg-ink/80 transition-colors tracking-wider uppercase text-sm"
            >
              Çıxış et
            </button>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-ink-muted mt-6 italic">
        "Tarixini bilən, gələcəyini daha yaxşı qurar."
      </p>
    </div>
  );
}
