import React, { useState } from 'react'

const Home = () => {
  const [experience, setExperience] = useState('')

  return (
  <div className="bg-gray-950 min-h-screen flex items-center justify-center">
  <div className="max-w-6xl w-full mx-auto px-8 py-20 flex items-start justify-between gap-12">
      {/* Left Side */}
      <div className="max-w-xl">
        <p className="text-green-400 text-sm font-medium mb-4">
          Restricted by opportunities?
        </p>
        <h1 className="text-white text-5xl font-bold leading-tight mb-6">
          Get the tech career you deserve. Faster.
        </h1>
        <p className="text-gray-400 text-sm mb-10">
          Structured coding courses that get you there faster with confidence.
        </p>
        <button className="bg-orange-500 text-white px-6 py-3 rounded font-medium hover:bg-orange-600 mb-12">
          Explore offerings ▾
        </button>

        {/* Stats */}
        <div className="flex flex-col gap-4 mt-4">
          {[
            { bold: "128% average hike", normal: "via our placement cell" },
            { bold: "1.5 Lac+ learners", normal: "cracked top tech companies" },
            { bold: "1,400+ alumni in MAANG", normal: "& 103 unicorn startups" },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-4 border-b border-gray-800 pb-4">
              <span className="text-green-400 text-xl">✔</span>
              <p className="text-white text-sm">
                <span className="font-bold">{stat.bold}</span> {stat.normal}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side — Form Card */}
      <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl flex-shrink-0">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Let's find the right course for you</h2>
        
        <p className="text-xs text-gray-500 mb-3 font-medium">Experience</p>
        <div className="flex flex-col gap-2 mb-5">
          {["Working Professional - Technical Roles", "Working Professional - Non Technical", "College Student - Final Year", "College Student - 1st to Pre-final Year", "Others"].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="radio"
                name="experience"
                value={opt}
                checked={experience === opt}
                onChange={(e) => setExperience(e.target.value)}
                className="accent-orange-500"
              />
              {opt}
            </label>
          ))}
        </div>

        <p className="text-xs text-gray-500 mb-2 font-medium">Select topic of interest</p>
        <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-500 mb-4 outline-none">
          <option>Select your options/choices</option>
          <option>Data Structures & Algorithms</option>
          <option>Web Development</option>
          <option>Data Science</option>
        </select>

        <p className="text-xs text-gray-500 mb-2 font-medium">Name</p>
        <input placeholder="Enter your name" className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-4 outline-none" />

        <p className="text-xs text-gray-500 mb-2 font-medium">Phone Number</p>
        <input placeholder="Enter phone number" className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-4 outline-none" />

        <p className="text-xs text-gray-500 mb-2 font-medium">Email</p>
        <input placeholder="Enter email" className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-6 outline-none" />

        <button className="w-full bg-orange-500 text-white py-3 rounded font-semibold hover:bg-orange-600">
          Find your course
        </button>

        <p className="text-xs text-gray-400 mt-4 text-center">
          I authorise Coding Ninjas to contact me with course updates & offers via Email/SMS/Whatsapp/Call.
        </p>
      </div>

    </div>
    </div>
  )
}

export default Home