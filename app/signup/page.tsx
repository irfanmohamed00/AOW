
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { LogIn, UserRoundPlus, Apple } from "lucide-react";

export default function SignupPage() {
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!agreeTerms) {
      alert("Please accept the Terms & Privacy Policy.");
      return;
    }

    alert("Registration form validated successfully!");
  };

  return (
    <main className="min-h-screen bg-[#000c2a] flex items-center justify-center px-4 py-8">

      <section className="w-full max-w-[600px] bg-[#08488e] border border-white/10 rounded-[22px] px-7 sm:px-10 py-10 text-white shadow-2xl">

        {/* Sign In / Sign Up Tabs */}
        <div className="flex items-center bg-[#07366d] rounded-[18px] p-1.5 mb-8 shadow-md">

          <Link
            href="/"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-base hover:bg-white/10 transition"
          >
            <LogIn size={20} />
            Sign In
          </Link>

          <div className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#f2385b] text-white font-semibold text-base shadow-md">
            <UserRoundPlus size={20} />
            Sign Up
          </div>

        </div>

        {/* Heading */}
        <h1 className="text-2xl sm:text-[27px] font-bold text-center mb-8">
          Create SkillKwiz Account
        </h1>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            autoComplete="name"
            required
            className="w-full h-[58px] px-4 bg-white text-gray-800 placeholder-gray-400 rounded-xl text-base outline-none focus:ring-2 focus:ring-[#f2385b]"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            autoComplete="email"
            required
            className="w-full h-[58px] px-4 bg-white text-gray-800 placeholder-gray-400 rounded-xl text-base outline-none focus:ring-2 focus:ring-[#f2385b]"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            autoComplete="new-password"
            minLength={8}
            required
            className="w-full h-[58px] px-4 bg-white text-gray-800 placeholder-gray-400 rounded-xl text-base outline-none focus:ring-2 focus:ring-[#f2385b]"
          />

          {/* Terms and Privacy */}
          <label className="flex items-center gap-3 text-sm sm:text-base cursor-pointer pt-1">

            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              required
              className="w-5 h-5 accent-[#f2385b] shrink-0 cursor-pointer"
            />

            <span>
              I agree to the Terms & Privacy Policy
            </span>

          </label>

          {/* Create Account */}
          <button
            type="submit"
            className="w-full h-[58px] bg-[#f2385b] text-white rounded-xl font-bold text-base hover:bg-[#e92e51] hover:shadow-lg transition-all duration-300"
          >
            Create Account
          </button>

        </form>

        {/* Social Login Divider */}
        <div className="flex items-center gap-3 my-7">

          <div className="flex-1 h-px bg-white/40" />

          <span className="text-white/80 text-sm">
            Or continue with
          </span>

          <div className="flex-1 h-px bg-white/40" />

        </div>

        {/* Social Icons */}
        <div className="flex justify-center items-center gap-4">

          {/* Google */}
          <div
            title="Google sign-in not connected"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md"
          >
            <span className="text-[27px] font-bold text-[#4285F4]">
              G
            </span>
          </div>

          {/* Apple */}
          <div
            title="Apple sign-in not connected"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md"
          >
            <Apple size={25} className="text-black" fill="black" />
          </div>

        </div>

      </section>

    </main>
  );
}
