
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

import api from "../services/api";
import { useAuth } from "../hooks/useAuth";
import ForgotPassword from "../Components/ForgotPassword";
import VerifyEmailPage from "../Components/VerifyEmail";

interface LoginResponse {
  success: boolean;
  message: string;
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: "brand" | "influencer" | "admin";
    isEmailVerified: boolean;
  };
}

interface LoginFormData {
  email: string;
  password: string;
}

export default function LoginPage() {
  const [activeView, setActiveView] = useState<"login" | "reset" | "verify">("login");
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): string | null => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return "Enter a valid email address.";
    }

    if (
      formData.password.length < 8 ||
      formData.password.length > 64
    ) {
      return "Password must be between 8 and 64 characters.";
    }

    return null;
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsLoading(true);

      const response = await api.post<LoginResponse>("/login", {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      const { accessToken, user } = response.data;

      // Store the authenticated user and access token.
      login(user, accessToken);

      if (!user.isEmailVerified) {
        setActiveView("verify");
        return;
      }

      if (user.role === "brand") {
        navigate("/brand", { replace: true });
      } else if (user.role === "influencer") {
        navigate("/creator", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          "Login failed. Please check your credentials."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="w-full px-8 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl  overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">

        {/* Branding section */}

        {/* BRANDING SECTION */}
        <section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-slate-950 text-white xl:pb-6 xl:pt-12 xl:pl-12 xl:pr-12 lg:p-8">

          {/* TOP BRAND IDENTITY */}
          <div className="relative z-10">

            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-violet-300">
              <span>✦</span>
              CREATOR × BRAND COLLABORATION
            </span>

            <h1 className="text-4xl font-extrabold leading-14 tracking--wide xl:text-4xl">
              Welcome back to{" "}
              <span className="text-violet-400">
                meaningful collaborations.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
              Continue connecting with creators and brands,
              discovering new opportunities, and growing
              your network — all in one place.
            </p>
          </div>

          {/* BOTTOM BRANDING */}
          <div className="relative z-10 mt-12 mb-0 border-t border-white/10 pt-6">

            <div className="flex items-center justify-between gap-4">

              <p className="text-sm text-slate-400">
                One platform. Endless possibilities.
              </p>

              <span className="text-xs font-semibold tracking-widest text-violet-300">
                COLLABORATE BETTER.
              </span>

            </div>

          </div>
    </section>



        {/* Login form */ }


  <section className="flex items-center justify-center p-5 sm:p-10 lg:p-12">

    {activeView === "reset" ? (
      <ForgotPassword onBackToLogin={() => setActiveView("login")} />
    ) : activeView === "verify" ? (
      <VerifyEmailPage />
    ) : (
      <div className="w-full max-w-md">

        {/* FORM HEADING */}
        <div className="mb-6">
          <p className="mb-2 text-xs font-bold tracking-widest text-violet-600 lg:hidden">
            COLLAB MARKETPLACE
          </p>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
            Welcome back
            <span className="text-violet-600 ml-2">✳</span>
          </h2>

          <p className="mt-2  text-sm sm:text-base text-slate-500">
            Enter your credentials to access your account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* EMAIL */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Email address
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}

                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-slate-300 bg-white pl-12 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 hover:border-violet-300"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <div className="mb-2 flex font-semibold items-center justify-between">

              <label
                htmlFor="password"
                className="text-sm font-semibold text-slate-800"
              >
                Password
              </label>

              <button
                type="button"
                onClick={() => setActiveView("reset")}
                className="text-sm text-slate-600 hover:text-slate-500 transition-colors"
              >
                Forgot Password?
              </button>

            </div>

            <div className="relative">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  <circle cx="12" cy="15.5" r="1" />
                </svg>
              </span>

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                minLength={8}
                maxLength={64}
                className="w-full rounded-xl border border-slate-300 bg-white pl-12 pr-20 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 hover:border-violet-300"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-salte-400 hover:text-slate-800"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isLoading}
            className="group w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-200 hover:from-violet-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {isLoading ? "Signing in..." : "Sign in"}

            {!isLoading && (
              <span className="text-xl transition-transform group-hover:translate-x-1">
                →
              </span>
            )}
          </button>

        </form>

        {/* CREATE ACCOUNT */}
        <div className="mt-6 flex items-center gap-4">

          <div className="h-px flex-1 bg-slate-200" />

          <p className="text-center text-sm text-slate-500 whitespace-nowrap">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-bold text-violet-600 hover:text-violet-800 transition-colors"
            >
              Create account
            </Link>
          </p>

          <div className="h-px flex-1 bg-slate-200" />

        </div>

      </div>
    )}
  </section>

      </div >
    </main >
  );
}
