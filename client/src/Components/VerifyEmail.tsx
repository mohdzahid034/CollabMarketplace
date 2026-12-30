
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";

import api from "../services/api";
import { useAuth } from "../hooks/useAuth";




interface ApiResponse {
  success: boolean;
  message: string;
}

interface CurrentUserResponse {
  success: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    role: "brand" | "influencer" | "admin";
    isEmailVerified: boolean;
  };
}

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const { user, token, login, logout } = useAuth();

  const [otp, setOtp] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Redirect if there is no authenticated session.
  useEffect(() => {
    if (!token || !user) {
      navigate("/login", { replace: true });
    } else if (user.isEmailVerified) {
      navigate(
        user.role === "brand"
          ? "/brand"
          : user.role === "influencer"
            ? "/creator"
            : "/",
        { replace: true }
      );
    }
  }, [token, user, navigate]);

  // Resend countdown.
  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const sendOtp = async () => {
    setError("");
    setMessage("");

    try {
      setIsSending(true);

      const response = await api.post<ApiResponse>("/auth/send-otp");

      setMessage(response.data.message || "Verification code sent.");
      setSecondsLeft(60);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          "Unable to send verification code."
        );

        if (err.response?.status === 429) {
          setSecondsLeft(60);
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleOtpChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 6);
    setOtp(value);
    setError("");
  };

  const handleVerify = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Enter a valid six-digit verification code.");
      return;
    }

    try {
      setIsVerifying(true);

      await api.post<ApiResponse>("/auth/verify-otp", { otp });

      // Fetch updated user information from the backend.
      const response = await api.get<CurrentUserResponse>("/auth/me");
      if (!response.data.user.isEmailVerified) {
        throw new Error("Email verification could not be confirmed.");
      }

      if (!token) {
        logout();
        navigate("/login", { replace: true });
        return;
      }

      login(response.data.user, token);

      const role = response.data.user.role;

      navigate(
        role === "brand"
          ? "/brand"
          : role === "influencer"
            ? "/creator"
            : "/",
        { replace: true }
      );
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          "Verification failed. Please try again."
        );
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsVerifying(false);
    }
  };

  if (!token || !user || user.isEmailVerified) {
    return null;
  }

  return (
    
<div className="w-full max-w-md">

  {/* HEADING */}
  <div className="mb-6 text-center">

    <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">

      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
        <path d="m15 15 2 2 4-4" />
      </svg>

    </div>

    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
      Verify your email
    </h1>

    <p className="mt-2 text-sm leading-6 text-slate-500">
      We need to verify your email address before you continue.
    </p>

    <p className="mt-2 inline-block max-w-full break-all rounded-xl bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700">
      {user.email}
    </p>

  </div>

  {/* SEND OTP */}
  <div className="mb-6">

    <button
      type="button"
      onClick={sendOtp}
      disabled={isSending || secondsLeft > 0}
      className="w-full mr-10 rounded-xl border border-violet-300 bg-violet-50 px-4 py-3 text-sm font-bold text-violet-700 transition-all hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isSending
        ? "Sending code..."
        : secondsLeft > 0
          ? `Resend code in ${secondsLeft}s`
          : "Send verification code"}
    </button>

  </div>

  <form onSubmit={handleVerify} className="space-y-6">

    {/* OTP INPUT */}
    <div>

      <label
        htmlFor="otp"
        className="mb-3 block text-sm font-semibold text-slate-800"
      >
        Enter six-digit verification code
      </label>

      <input
        id="otp"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        value={otp}
        onChange={handleOtpChange}
        placeholder="000000"
        maxLength={6}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-3xl font-bold tracking-[0.6em] text-slate-900 placeholder:text-slate-300 outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
      />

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

    {/* VERIFY BUTTON */}
    <button
      type="submit"
      disabled={isVerifying || otp.length !== 6}
      className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isVerifying ? "Verifying..." : "Verify email"}
    </button>

  </form>

  {/* FOOTER */}
  <p className="mt-6 text-center text-xs leading-6 text-slate-500">
    The verification code expires after 10 minutes.
    Check your spam folder if you don't receive it.
  </p>

</div>

  );
}
