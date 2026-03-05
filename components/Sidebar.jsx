"use client"

import { useState } from "react"
import Link from "next/link"

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`bg-white border-r border-slate-200 p-6 text-slate-800 transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mb-6 bg-blue-500 text-white px-3 py-1 rounded"
      >
        {collapsed ? "→" : "←"}
      </button>

      {!collapsed && (
        <>
          <h1 className="text-xl font-bold mb-6 text-gray-900">
            Data Science
          </h1>

          <nav className="space-y-3">
            <Link href="/" className="block text-gray-700 hover:text-blue-600">
              Home
            </Link>

            <Link href="/labs" className="block text-gray-700 hover:text-blue-600">
              Labs
            </Link>
          </nav>
        </>
      )}
    </aside>
  )
}