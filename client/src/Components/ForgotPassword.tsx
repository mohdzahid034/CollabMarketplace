
import { useState } from "react";
import axios from "axios";
import api from "../services/api";

interface ResetPasswordProps {
  onBackToLogin?: () => void;
}


export default function ForgotPassword({ onBackToLogin }: ResetPasswordProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    try {
      setIsLoading(true);

      const response = await api.post("/password-reset-request", {
        email: email.trim().toLowerCase(),
      });

      setMessage(
        response.data.message ||
          "If an account exists with this email, a reset link will be sent."
      );
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "Unable to process your request. Please try again."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    
<div className="w-full max-w-md">

  {/* HEADING */}
  <div className="mb-6">

    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    </div>

    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
      Forgot password?
    </h1>

    <p className="mt-2 text-sm sm:text-base leading-6 text-slate-500">
      Enter your registered email address. If an account
      exists, we'll send you a password reset link.
    </p>

  </div>

  <form onSubmit={handleSubmit} className="space-y-6">

    {/* EMAIL */}
    <div>
      <label
        htmlFor="reset-email"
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
          id="reset-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
          className="w-full rounded-xl border border-slate-300 bg-white pl-12 pr-4 py-3 text-sm outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-100 hover:border-violet-300"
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
    {message && (
      <p
        role="status"
        className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700"
      >
        {message}
      </p>
    )}

    {/* SUBMIT */}
    <button
      type="submit"
      disabled={isLoading}
      className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:from-violet-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isLoading ? "Sending..." : "Send reset link"}
    </button>

  </form>

  {/* BACK TO LOGIN */}
  <p className="mt-6 gap-1 flex justify-center font-bold text-sm text-slate-500 whitespace-nowrap">

    Remember your password?

    <button
      type="button"
      onClick={() => onBackToLogin?.()}
      className="font-bold text-slate-600 hover:text-slate-500 transition-colors"
    >
      Back to login
    </button>

  </p>

</div>

  );
}
