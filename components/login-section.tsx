
"use client";

import Link from "next/link";
import Image from "next/image";

export default function LoginSection() {
  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">

          {/* Left Side - Light Theme Image */}
          <div className="w-full md:w-1/2 p-6 md:p-8 bg-gradient-to-br from-white via-blue-50 to-sky-100 flex flex-col items-center justify-center">

            <div className="text-center mb-4">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d]">
                Welcome to
                <br />
                <span className="text-[#f73e5d]">SkillKwiz</span>
              </h2>

              <p className="text-gray-600 mt-3 text-sm">
                Discover, evaluate and authenticate professional skills.
              </p>
            </div>

            {/* New Light Theme Image */}
            <div className="w-full flex justify-center items-center">
              <Image
                src="/images/homepage/skillkwiz-login.png"
                alt="SkillKwiz professional learning and skill assessment"
                width={700}
                height={600}
                priority
                className="w-full h-auto max-h-[420px] object-contain rounded-lg"
              />
            </div>

            <p className="text-sm text-gray-500 text-center mt-4">
              Authenticate Skills, Simplify Hiring.
            </p>

          </div>

          {/* Right Side - Login Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">

              <h2 className="text-xl font-bold text-white mb-6">
                Sign in to Skill Kwiz
              </h2>

              <form className="space-y-4">

                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    required
                    className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center text-white text-sm">
                    <input
                      type="checkbox"
                      className="h-4 w-4 mr-2"
                    />
                    Remember me
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-white text-sm hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
                >
                  Sign In
                </button>

                {/* Signup Option */}
                <div className="text-center text-white pt-2">
                  <p className="text-sm">
                    Don't have an account?{" "}
                    <Link
                      href="/signup"
                      className="text-[#f6c648] font-semibold hover:underline"
                    >
                      Sign Up
                    </Link>
                  </p>
                </div>

                <div className="text-center text-white pt-2">
                  <p className="mb-3 text-sm">
                    — Or Login with —
                  </p>

                  <div className="flex justify-center space-x-4">

                    <button
                      type="button"
                      aria-label="Google login"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <span className="text-red-500 font-bold text-lg">
                        G
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-label="Apple login"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <span className="text-black font-bold text-lg">
                        
                      </span>
                    </button>

                  </div>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
