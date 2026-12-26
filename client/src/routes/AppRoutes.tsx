
import { Navigate, Routes, Route } from "react-router";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import RegisterPage from "../pages/RegisterPage";

import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";
import BrandDashLayout from "../layouts/BrandDashLayout";
import CreatorDashLayout from "../layouts/CreatorDashLayout";

import ProtectedRoute from "./ProtectedRoute";
import AuthTest from "../pages/AuthTest";
import BrandOverview from "../pages/BrandOverview";
import CreatorOverview from "../pages/CreatorOverview";

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/creatordashlayout" element={<CreatorDashLayout />} />
      <Route path="/branddashlayout" element={<BrandDashLayout />} />
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth-test" element={<AuthTest />} />
        <Route element={<AuthLayout />}>
          <Route path="/signup" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Route>

      {/* Brand protected routes */}
      <Route element={<ProtectedRoute allowedRoles={["brand"]} />}>
        <Route path="/brand" element={<BrandDashLayout />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<BrandOverview />} />
        </Route>
      </Route>

      {/* Creator protected routes */}
      <Route element={<ProtectedRoute allowedRoles={["influencer"]} />}>
        <Route path="/creator" element={<CreatorDashLayout />} >
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<CreatorOverview />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
