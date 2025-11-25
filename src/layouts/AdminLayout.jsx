// src/layouts/AdminLayout.jsx
import React from "react";
import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLayout() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-5 hidden md:block">
        <h2 className="text-xl font-bold mb-6">Masjid Admin</h2>

        <nav className="space-y-3">
          <Link to="/admin" className="block p-2 hover:bg-gray-200 rounded">
            Dashboard
          </Link>
          <Link to="/admin/members" className="block p-2 hover:bg-gray-200 rounded">
            Members
          </Link>
          <Link to="/admin/subscriptions" className="block p-2 hover:bg-gray-200 rounded">
            Subscriptions
          </Link>
          <Link to="/admin/gallery" className="block p-2 hover:bg-gray-200 rounded">
            Gallery
          </Link>
          <Link to="/admin/downloads" className="block p-2 hover:bg-gray-200 rounded">
            Downloads
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        {/* Header */}
        <header className="flex justify-between mb-6">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <div className="bg-white px-4 py-2 rounded shadow">
            <span className="font-semibold">Logged in as:</span> {user?.username}
          </div>
        </header>

        {/* Dynamically load child pages */}
        <Outlet />

      </main>
    </div>
  );
}
