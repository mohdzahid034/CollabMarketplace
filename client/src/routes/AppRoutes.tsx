
import { Navigate, Routes, Route } from "react-router";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import RegisterPage from "../pages/RegisterPage";

import PublicLayout from "../layouts/PublicLayout";
import BrandDashLayout from "../layouts/BrandDashLayout";
import CreatorDashLayout from "../layouts/CreatorDashLayout";

import ProtectedRoute from "./ProtectedRoute";
import BrandOverview from "../pages/BrandOverview";
import CreatorOverview from "../pages/CreatorOverview";
import VerifyEmailPage from "../Components/VerifyEmail";
import ForgotPassword from "../Components/ForgotPassword";
import ResetPassword from "../Components/ResetPassword";

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/creatordashlayout" element={<CreatorDashLayout />} />
      <Route path="/branddashlayout" element={<BrandDashLayout />} />

      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Verify-email Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/verify-email" element={<VerifyEmailPage />} />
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
