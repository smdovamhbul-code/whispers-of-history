import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  Outlet,
} from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "./store/store";

import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import SearchPage from "./SearchPage";
import HistoryDetailPage from "./pages/HistoryDetailPage";
import ArchiveCategoryPage from "./pages/ArchiveCategoryPage";

function AdminRoute() {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

function SimplePage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-paper border-2 border-border-vintage p-6 shadow-sm">
      <h2 className="text-3xl font-bold mb-2">{title}</h2>
      <p className="text-ink-muted">{description}</p>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="archive/:category" element={<ArchiveCategoryPage />} />
          <Route path="history/:id" element={<HistoryDetailPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />

          <Route path="profile" element={<ProfilePage />} />

          <Route element={<AdminRoute />}>
            <Route path="admin" element={<AdminPage />} />
            <Route path="admin/users" element={<AdminUsersPage />} />
            <Route
              path="admin/history"
              element={
                <SimplePage
                  title="Tarixi Məlumatlar"
                  description="Tarixi qeydlərin idarəedilməsi."
                />
              }
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;