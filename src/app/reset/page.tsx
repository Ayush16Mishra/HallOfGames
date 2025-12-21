"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ResetPasswordPage() {
  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      <motion.form
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative group bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 overflow-hidden"
      >
        {/* Shine effect */}
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-1000 ease-in-out"></span>

        <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center relative z-10">
          Reset Password
        </h2>

        <p className="text-gray-300 mb-6 text-center text-sm relative z-10">
          Enter your new password below.
        </p>

        {/* New Password Input */}
        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="password"
          placeholder="New Password"
          className="w-full p-3 mb-4 rounded-lg bg-gray-800/60 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition relative z-10"
        />

        {/* Confirm Password Input */}
        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="password"
          placeholder="Confirm New Password"
          className="w-full p-3 mb-4 rounded-lg bg-gray-800/60 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition relative z-10"
        />

        {/* Reset Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg font-semibold shadow-lg hover:from-blue-500 hover:to-purple-500 transition relative z-10"
        >
          Reset Password
        </motion.button>

        {/* Back to Login */}
        <div className="mt-4 text-center relative z-10">
          <p className="text-sm text-gray-300">
            Password reset successful!{" "}
            <Link href="/login" className="text-blue-400 hover:underline">
              Go to Login
            </Link>
          </p>
        </div>
      </motion.form>
    </div>
  );
}
