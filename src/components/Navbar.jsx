import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-pink-100 via-yellow-50 to-blue-100 text-center py-2 text-sm text-gray-700">
        ✦ Become AI ready <span className="underline font-semibold cursor-pointer">check our AI courses</span>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white text-gray-800 py-4 shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-8 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">C</div>
          <span className="font-semibold text-lg">coding<span className="font-bold">ninjas</span></span>
        </div>

        {/* Nav Links */}
        <div className="flex gap-8 text-sm font-medium">
          <button className="hover:text-orange-500 flex items-center gap-1">
            For working professionals <span>▾</span>
          </button>
          <button className="hover:text-orange-500 flex items-center gap-1">
            For College Students <span>▾</span>
          </button>
        </div>

        {/* Right Side */}
        <div className="flex gap-4 items-center">
          <button className="border border-gray-800 px-4 py-2 rounded text-sm hover:bg-gray-100">
            My Classroom
          </button>
          <div className="bg-orange-500 text-white rounded-full w-9 h-9 flex items-center justify-center font-bold text-sm">
            S
          </div>
        </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar