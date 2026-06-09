import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#1a1208] text-gray-300 px-8 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-4 gap-12 mb-12">

          {/* Column 1 — Logo + Contact */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">C</div>
              <span className="text-white font-semibold text-lg">coding<span className="font-bold">ninjas</span></span>
            </div>

            <p className="text-white font-semibold mb-4">Contact us</p>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <span>📞</span> 1800-123-3598
              </div>
              <div className="flex items-center gap-2">
                <span>✉</span> contact@codingninjas.com
              </div>
              <div className="flex items-start gap-2">
                <span>📍</span>
                <span>Tower-C Unitech Cyber Park, Sector 39, Gurugram, Haryana</span>
              </div>
            </div>

            <p className="text-white font-semibold mt-8 mb-4">Our offerings</p>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <div className="bg-orange-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">C</div>
                <span>codingninjas <span className="text-gray-500">/job-bootcamp</span></span>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-orange-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">C</div>
                <span><span className="text-orange-500 font-bold">code</span>360 <span className="text-gray-500 text-xs">by codingninjas</span></span>
              </div>
            </div>
          </div>

          {/* Column 2 — Coding Ninjas */}
          <div>
            <p className="text-white font-semibold mb-6">Coding Ninjas</p>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              {["Careers", "Privacy policy", "Terms & conditions", "Pricing & refund policy", "Bug bounty", "Review", "Press release"].map(item => (
                <li key={item} className="hover:text-white cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Products */}
          <div>
            <p className="text-white font-semibold mb-6">Products</p>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              {["Job Bootcamp", "Code 360", "Professional Certifications", "Student Certifications"].map(item => (
                <li key={item} className="hover:text-white cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Community */}
          <div>
            <p className="text-white font-semibold mb-6">Community</p>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              {["10X Club", "Student Chapters", "Hire from us"].map(item => (
                <li key={item} className="hover:text-white cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-white rounded-2xl p-6 flex items-center justify-between mb-8">
          <div className="flex items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-gray-900 text-lg">Job Bootcamp</span>
                <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">For professionals</span>
              </div>
              <p className="text-gray-500 text-sm">Placement assistance, live+ & blended learning</p>
            </div>
            <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 whitespace-nowrap">
              Explore Job Bootcamp
            </button>
          </div>
          <div className="w-px h-16 bg-gray-200 mx-6" />
          <div className="flex items-center gap-6">
            <div>
              <p className="font-bold text-gray-900 text-lg mb-1">IIT Certifications</p>
              <p className="text-gray-500 text-sm">Programs in collaboration with IIT</p>
            </div>
            <button className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 whitespace-nowrap">
              Explore IIT Certifications
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 flex items-center justify-between">
          <p className="text-gray-500 text-sm">Copyright © Sunrise Mentors Pvt. Ltd.</p>
          <div className="flex gap-4 text-gray-400 text-xl">
            <span className="hover:text-white cursor-pointer"></span>
            <span className="hover:text-white cursor-pointer"></span>
            <span className="hover:text-white cursor-pointer"></span>
            <span className="hover:text-white cursor-pointer"></span>
            <span className="hover:text-white cursor-pointer"></span>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer