"use client";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-56 h-screen border-r bg-white p-5">
      <h3 className="text-xl font-semibold mb-6">Admin Panel</h3>

      <ul className="space-y-3">
        <li>
          <Link 
            href="/admin"
            className="block px-2 py-1 rounded hover:bg-gray-100"
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link 
            href=""
            className="block px-2 py-1 rounded hover:bg-gray-100"
          >
            Users
          </Link>
        </li>

        <li>
          <Link 
            href=""
            className="block px-2 py-1 rounded hover:bg-gray-100"
          >
            Settings
          </Link>
        </li>
      </ul>
    </aside>
  );
}
