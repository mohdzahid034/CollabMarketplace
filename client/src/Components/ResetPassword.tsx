
import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import api from "../services/api";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("This password reset link is invalid or missing.");
      return;
    }

    if (newPassword.length < 8 || newPassword.length > 64) {
      setError("Password must be between 8 and 64 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/reset-password", {
        newPassword,
        token,
      });

      setSuccess(
        response.data.message || "Your password has been reset successfully."
      );

      setTimeout(() => navigate("/login"), 1800);
    } catch (err: unknown) {
      const message =
        err instanceof Error && "response" in err
          ? (
              err as {
                response?: { data?: { message?: string } };
              }
            ).response?.data?.message
          : undefined;

      setError(message || "Unable to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    
<main className="min-h-screen bg-[#faf9ff] flex items-center justify-center px-4 py-10 sm:px-6">

  <div className="w-full max-w-md rounded-2xl border border-violet-100 bg-white p-6 shadow-[0_10px_40px_rgba(109,40,217,0.08)] sm:p-9">

    {/* BACK TO LOGIN */}
    <Link
      to="/login"
      className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800 transition-colors"
    >
      <span className="text-lg">←</span>
      Back to Login
    </Link>

    {/* HEADING */}
    <div className="mt-8 mb-9">

      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
        <svg
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <rect x="4" y="10" width="16" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15.5" r="1" />
        </svg>
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
        Create New Password
      </h1>

      <p className="mt-3 text-sm sm:text-base leading-6 text-slate-500">
        Enter a new password for your CollabMarketplace account.
      </p>

    </div>

    {/* INVALID TOKEN */}
    {!token ? (

      <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm leading-6 text-red-700">

        <p>
          Invalid reset link. Request a new password reset link.
        </p>

        <Link
          to="/forgot-password"
          className="mt-2 inline-block font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2"
        >
          Request new link →
        </Link>

      </div>

    ) : (

      /* RESET PASSWORD FORM */
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* NEW PASSWORD */}
        <div>

          <label
            htmlFor="newPassword"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            New Password
          </label>

          <div className="relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
            </span>

            <input
              id="newPassword"
              type={showPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              minLength={8}
              maxLength={64}
              autoComplete="new-password"
              required
              className="w-full rounded-xl border border-slate-300 bg-white pl-12 pr-20 py-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-100 hover:border-violet-300"
            />

            <button
              type="button"
              onClick={() => setShowPassword((previous) => !previous)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-violet-600 hover:text-violet-800"
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

        </div>

        {/* CONFIRM PASSWORD */}
        <div>

          <label
            htmlFor="confirmPassword"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            Confirm Password
          </label>

          <div className="relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
            </span>

            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              minLength={8}
              maxLength={64}
              autoComplete="new-password"
              required
              className="w-full rounded-xl border border-slate-300 bg-white pl-12 pr-4 py-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-100 hover:border-violet-300"
            />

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

        {/* SUCCESS */}
        {success && (
          <p
            role="status"
            className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            {success}
          </p>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading || Boolean(success)}
          className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:from-violet-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {loading ? "Updating Password..." : "Reset Password"}
        </button>

      </form>

    )}

  </div>

</main>

  );
}
