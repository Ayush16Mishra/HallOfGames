"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { signIn, SignInResponse } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res: SignInResponse | undefined = await signIn("credentials", {
      redirect: false,
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (res?.ok) {
      alert("Login successful!");
      router.push("/dashboard"); // redirect after login
    } else {
      alert(res?.error || "Login failed");
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-4">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative group bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 overflow-hidden"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center relative z-10">
          Log in
        </h2>

        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 mb-4 rounded-lg bg-gray-800/60 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition relative z-10"
        />

        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 mb-4 rounded-lg bg-gray-800/60 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition relative z-10"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          disabled={loading}
          className={`w-full bg-gradient-to-r from-green-600 to-emerald-600 p-3 rounded-lg font-semibold shadow-lg hover:from-green-500 hover:to-emerald-500 transition relative z-10 ${
            loading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Loading..." : "Log in"}
        </motion.button>

        <p className="mt-4 text-center text-gray-300 relative z-10">
          Don’t have an account?{" "}
          <Link href="/signup" className="text-blue-400 hover:underline">
            Sign up
          </Link>
        </p>

        <p className="mt-4 text-center text-gray-300 relative z-10">
          Or log in with:
        </p>
        <div className="flex justify-center gap-4 mt-2">
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="px-4 py-2 bg-red-500 rounded hover:bg-red-600 transition"
          >
            Google
          </button>
        </div>
      </motion.form>
    </div>
  );
}
