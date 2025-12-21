"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { signIn, SignInResponse } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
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
      alert("Signup/login successful!");
      router.push("/dashboard");
    } else {
      alert(res?.error || "Signup failed");
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative group bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 overflow-hidden"
      >
        <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center relative z-10">
          Create an account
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
          className={`w-full bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg font-semibold shadow-lg hover:from-blue-500 hover:to-purple-500 transition relative z-10 ${
            loading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Loading..." : "Sign up"}
        </motion.button>

        <p className="mt-4 text-center text-gray-300 relative z-10">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400 hover:underline">
            Log in
          </Link>
        </p>

        <p className="mt-4 text-center text-gray-300 relative z-10">
          Or sign up with:
        </p>
        <div className="flex justify-center gap-4 mt-2">
          <button
            type="button"
            onClick={() => signIn("google")}
            className="px-4 py-2 bg-red-500 rounded hover:bg-red-600 transition"
          >
            Google
          </button>
        </div>
      </motion.form>
    </div>
  );
}
