import { Routes, Route, Navigate } from "react-router";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import RegisterPage from "../pages/RegisterPage";
import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";
import BrandDashLayout from "../layouts/BrandDashLayout";
import CreatorDashLayout from "../layouts/CreatorDashLayout";
function AppRoutes() {
    return (


        <Routes>
            <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route element={<AuthLayout />}>
                    <Route path="/signup" element={<RegisterPage />} />
                    <Route path="/login" element={<LoginPage />} />
                </Route>
            </Route>

            <Route>
                <Route path="/brand" element={<BrandDashLayout />}>
                    
                </Route>
                <Route path="/branddashlayout" element={<BrandDashLayout />} />
            </Route>

            <Route>
                <Route path="/creator" element={<CreatorDashLayout />}>
                </Route>
                <Route path="/creatordashlayout" element={<CreatorDashLayout />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}
export default AppRoutes;