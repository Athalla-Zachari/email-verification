import { useState } from "react";
import { Link } from "react-router-dom";

export default function forgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("sending reset link to: ", email);

    setSubmitted(true);
  };
  
  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 font-sans">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl text-center border border-gray-100">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Check your mail
          </h2>
          <p className="text-gray-500 mb-6">
            We have sent password recovery instructions to{" "}
            <span className="font-semibold text-gray-800">{email}</span>.
          </p>

          <div className="space-y-4">
            <button
              onClick={() => window.open("https://gmail.com", "_blank")}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all"
            >
              Open Email App
            </button>

            <div className="block">
              <Link
                to="/"
                className="text-sm font-semibold text-gray-600 hover:text-gray-900"
              >
                Skip, I'll confirm later
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 font-sans text-gray-900 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-gray-100">
        <div className="mb-8">
          <Link
            to="/"
            className="text-sm text-gray-500 hover:text-gray-900 flex items-center mb-4"
          >
            <i class="fa-solid fa-angle-left"></i>Back to Login
          </Link>
          <h1 className="text-2xl font-bold tracking-tight mt-5">
            Forgot password?
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            No worries, we'll send you reset instructions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 text-left"
            >
              Email address
            </label>
            <input
              type="email"
              required
              className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all duration-200"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}
