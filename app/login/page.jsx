"use client";

import Link from "next/link";
import { useState } from "react";
import api from "@/app/lib/api";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await api.post("/auth/login", formData);

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      console.log(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl flex items-center justify-center gap-16">

        {/* Left Side */}
        <div className="hidden lg:flex flex-1 justify-center">
          <div className="relative">
            <div className="absolute inset-0 blur-3xl opacity-30 bg-pink-300 rounded-full"></div>

            <div className="relative bg-white rounded-[40px] shadow-2xl border p-4">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop"
                alt="Preview"
                className="w-[320px] h-[620px] object-cover rounded-[30px]"
              />
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full max-w-md">
          <div className="bg-white/90 backdrop-blur-md border border-gray-200 rounded-3xl shadow-2xl px-8 py-10">

            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white text-3xl font-bold">◎</span>
              </div>
            </div>

            <h1 className="text-4xl font-bold text-center mb-2">
              Instagram
            </h1>

            <p className="text-center text-gray-500 text-sm mb-8">
              Welcome back, sign in to continue
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50"
              />

              <input
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-pink-500 to-purple-600"
              >
                {loading ? "Logging in..." : "Log In"}
              </button>
            </form>

            <p className="text-center text-sm mt-6 text-gray-600">
              Forgot password?
            </p>
          </div>

          <div className="text-center mt-5 bg-white rounded-2xl py-5 shadow-lg border">
            <p className="text-sm">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="text-pink-600 font-semibold hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}