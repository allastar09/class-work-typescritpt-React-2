import React from 'react'
import { Link, Outlet } from 'react-router'

const Layout = () => (
  <div className="min-h-screen bg-gray-50">
    <nav className="border-b border-gray-200 bg-white px-6 py-5">
      <div className="flex items-center justify-center gap-10">
        <Link
          to="/"
          className="text-base font-semibold tracking-wide text-gray-700 transition hover:text-indigo-600"
        >
          Home
        </Link>

        <Link
          to="/users"
          className="text-base font-semibold tracking-wide text-gray-700 transition hover:text-indigo-600"
        >
          Users
        </Link>
        <Link
          to="/info"
          className="text-base font-semibold tracking-wide text-gray-700 transition hover:text-indigo-600"
        >
          Products
        </Link> 
      </div>
    </nav>

    <Outlet />
  </div>
)

export default Layout