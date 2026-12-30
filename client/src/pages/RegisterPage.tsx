
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import api from "../services/api";

type UserRole = "brand" | "influencer";

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

interface RegisterResponse {
  success: boolean;
  message: string;
}

export default function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegisterFormData>({
    name: "",
    email: "",
    password: "",
    role: "influencer",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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
    if (formData.name.trim().length < 2) {
      return "Name must contain at least 2 characters.";
    }

    if (formData.name.trim().length > 50) {
      return "Name cannot exceed 50 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return "Enter a valid email address.";
    }

    if (formData.password.length < 8 || formData.password.length > 64) {
      return "Password must be between 8 and 64 characters.";
    }

    return null;
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsLoading(true);

      const response = await api.post<RegisterResponse>("/signUp", {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role,
      });

      setSuccess(response.data.message || "Registration successful.");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          "Registration failed. Please try again."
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
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">

        {/* Left branding section - hidden on mobile */}
        
{/* LEFT BRANDING SECTION - HIDDEN ON MOBILE */}
<section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-slate-950 p-8 text-white xl:p-12">

  {/* BRAND IDENTITY */}
  <div className="relative z-10">


    {/* MAIN BRANDING CONTENT */}
    <div className="mt-5 max-w-lg">

      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-violet-300">
        <span>✦</span>
        YOUR NEXT COLLABORATION STARTS HERE
      </span>

      <h1 className="text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">
        Build meaningful{" "}
        <span className="text-violet-400">
          collaborations.
        </span>
        <br />
        Grow beyond limits.
      </h1>

      <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
        Connect brands with creators, discover exciting
        opportunities, and turn your ideas into impactful
        partnerships — all in one place.
      </p>

      {/* PLATFORM BENEFITS */}
      <div className="mt-12 space-y-5">

        {/* BENEFIT 1 */}
        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-xl text-violet-300">
            ♢
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Discover the Right Partners
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Find creators and brands that match your goals.
            </p>
          </div>

        </div>

        {/* BENEFIT 2 */}
        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-xl text-violet-300">
            ◈
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Collaborate with Confidence
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Transparent contracts and secure payments.
            </p>
          </div>

        </div>

        {/* BENEFIT 3 */}
        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-xl text-violet-300">
            ↗
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Turn Ideas into Results
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Build partnerships that drive real growth.
            </p>
          </div>

        </div>

      </div>

    </div>
  </div>

  {/* BOTTOM BRANDING */}
  <div className="relative z-10 mt-12 border-t border-white/10 pt-6">

    <div className="flex items-center justify-between gap-4">

      <p className="text-sm text-slate-400">
        One platform. Endless possibilities.
      </p>

      <span className="text-xs font-semibold tracking-widest text-violet-300">
        START YOUR JOURNEY.
      </span>

    </div>

  </div>

</section>


        {/* Registration form */}

        {/* Registration form */}
        <section className="flex items-center justify-center p-5 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">

            {/* FORM HEADING */}
            <div className="mb-6">
              <p className="mb-2 text-xs font-bold tracking-widest text-violet-600 lg:hidden">
                COLLAB MARKETPLACE
              </p>

              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Create account
                <span className="ml-2 text-violet-600">✳</span>
              </h2>

              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Join our community and start building meaningful collaborations.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* ROLE SELECTION */}
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-slate-800">
                  I want to join as
                </legend>

                <div className="grid grid-cols-2 gap-3">

                  <button
                    type="button"
                    aria-pressed={formData.role === "influencer"}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        role: "influencer",
                      }))
                    }
                    className={`rounded-xl border-2 px-3 py-1 text-sm font-bold transition-all duration-200 h-25 ${formData.role === "influencer"
                        ? "border-violet-500 bg-violet-50 text-violet-700 shadow-sm shadow-violet-100"
                        : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50/50"
                      }`}
                  >
                    <div className="relative flex w-full items-center justify-center">
                    <span className="flex justify-center mb-1 text-xl">✦</span>
                    {formData.role === "influencer" && (
                      <span className="absolute right-0 flex h-5 w-5 items-center justify-center  rounded-full bg-violet-600 text-xs text-white">
                        ✓
                      </span>
                    )}
                    </div>
                    Creator
                    <span className="mt-1 mb-1 block text-xs font-normal opacity-70">
                      Create & collaborate
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={formData.role === "brand"}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        role: "brand",
                      }))
                    }
                    className={`rounded-xl border-2 px-3 py-1 text-sm font-bold transition-all duration-200 ${formData.role === "brand"
                        ? "border-violet-500 bg-violet-50 text-violet-700 shadow-sm shadow-violet-100"
                        : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50/50"
                      }`}
                  >
                    <div className="relative flex w-full items-center justify-center">
                    <span className="flex justify-center mb-1 text-xl">◈</span>
                    {formData.role === "brand" && (
                      <span className="absolute right-0 flex h-5 w-5 items-center justify-center  rounded-full bg-violet-600 text-xs text-white">
                        ✓
                      </span>
                    )}
                    </div>
                    Brand
                    <span className="mt-1 mb-1 block text-xs font-normal opacity-70">
                      Discover creators
                    </span>
                  </button>

                </div>
              </fieldset>

              {/* FULL NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Full name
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
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                    </svg>
                  </span>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    minLength={2}
                    maxLength={50}
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-violet-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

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
                      className="h-5 w-5"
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
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-violet-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Password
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
                      <circle cx="12" cy="15.5" r="1" />
                    </svg>
                  </span>

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={8}
                    maxLength={64}
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-20 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-violet-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-violet-600 transition-colors hover:text-violet-800"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Use 8–64 characters.
                </p>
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
                  className="rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700"
                >
                  {success}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={isLoading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-700 hover:to-indigo-700 hover:shadow-xl hover:shadow-violet-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isLoading ? "Creating account..." : "Create account"}

                {!isLoading && (
                  <span className="text-xl transition-transform group-hover:translate-x-1">
                    →
                  </span>
                )}
              </button>

            </form>

            {/* LOGIN LINK */}
            <div className="mt-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />

              <p className="whitespace-nowrap text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-violet-600 transition-colors hover:text-violet-800"
                >
                  Login
                </Link>
              </p>

              <div className="h-px flex-1 bg-slate-200" />
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}
