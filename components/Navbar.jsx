"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 bg-white border-b shadow-sm flex items-center justify-between">

      <h1 className="text-xl font-semibold text-gray-800">MyWebsite</h1>

      <div className="flex items-center gap-6">
        <Link href="/" className="text-gray-700 hover:text-blue-600 transition">
          Home
        </Link>

        <Link href="/about" className="text-gray-700 hover:text-blue-600 transition">
          About
        </Link>

        <Link href="/profile" className="text-gray-700 hover:text-blue-600 transition">
          Profile
        </Link>
      </div>
    </nav>
  );
}
