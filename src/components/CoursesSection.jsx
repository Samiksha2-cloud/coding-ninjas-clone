import React, { useState } from 'react'

const coursesData = {
  professionals: [
    {
      title: "Professional Certification in Data Analytics with GenAI",
      institute: "IITM Pravartak, TIH IIT Madras",
      tag: "IIT Certification",
      duration: "6 months",
      closed: false,
    },
    {
      title: "PG Certification in Data Analytics with GenAI",
      institute: "E&ICT Academy, IIT Guwahati",
      tag: "IIT Certification",
      duration: "6 months",
      closed: true,
    },
    {
      title: "Professional Certification in Data Analytics with GenAI",
      institute: "Vishlesan i-hub, IIT Patna",
      tag: "IIT Certification",
      duration: "6 months",
      closed: true,
    },
  ],
  students: [
    {
      title: "Training and Internship Certification in Data Analytics...",
      institute: "Vishlesan i-hub, IIT Patna",
      tag: "IIT Certification",
      duration: "6 months",
      closed: true,
    },
    {
      title: "Advanced Certification in Data Analytics with GenAI",
      institute: "iHub, IIT Mandi | Coding Ninjas",
      tag: "IIT Certification",
      duration: "6 months",
      closed: false,
    },
    {
      title: "Advanced Certification in Software Development with...",
      institute: "IITM Pravartak, TIH IIT Madras",
      tag: "IIT Certification",
      duration: "9 months",
      closed: false,
    },
  ],
}

const filters = ["All", "Data Analytics", "Generative AI", "Software Development", "Data Science"]
const studentFilters = ["All", "Data Analytics", "Software Development", "Data Structures and Algorithms"]

const CourseCard = ({ course }) => (
  <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
    {/* Image placeholder */}
    <div className="bg-gray-200 h-44 w-full relative">
      <div className="absolute bottom-2 left-2 bg-white rounded p-1 w-10 h-10 flex items-center justify-center text-xs font-bold text-orange-500">
        IIT
      </div>
    </div>

    {/* Card Content */}
    <div className="p-4">
      <h3 className="font-bold text-gray-900 text-sm mb-1">{course.title}</h3>
      <p className="text-gray-500 text-xs mb-3">{course.institute}</p>

      {/* Tags */}
      <div className="flex gap-2 mb-4">
        <span className="bg-orange-100 text-orange-600 text-xs px-3 py-1 rounded-full">
          {course.tag}
        </span>
        {course.closed && (
          <span className="bg-red-100 text-red-500 text-xs px-3 py-1 rounded-full">
            Enrolment closed
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-3">
        <div className="flex gap-2 text-blue-500 text-lg">
          ✦ 🗄 𝕄
        </div>
        <span className="text-gray-500 text-xs">{course.duration}</span>
      </div>
    </div>
  </div>
)

const CoursesSection = () => {
  const [proFilter, setProFilter] = useState('All')
  const [studentFilter, setStudentFilter] = useState('All')

  return (
    <section className="bg-white py-16 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-center text-6xl font-bold text-gray-100 tracking-widest uppercase mb-12 hover:text-gray-900 transition-colors duration-300 cursor-default">
        Our Courses
        </h2>

        {/* For Working Professionals */}
        <div className="mb-12">
          <h3 className="font-bold text-gray-900 text-lg mb-4">For working professionals</h3>

          {/* Filter Pills */}
          <div className="flex gap-3 mb-6 flex-wrap">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setProFilter(f)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${
                  proFilter === f
                    ? 'border-gray-900 font-semibold'
                    : 'border-gray-300 text-gray-500 hover:border-gray-500'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <hr className="mb-6 border-gray-200" />

          {/* Cards */}
          <div className="grid grid-cols-3 gap-6">
            {coursesData.professionals.map((course, i) => (
              <CourseCard key={i} course={course} />
            ))}
          </div>
        </div>

        {/* For College Students */}
        <div>
          <h3 className="font-bold text-gray-900 text-lg mb-4">For College Students</h3>

          <div className="flex gap-3 mb-6 flex-wrap">
            {studentFilters.map(f => (
              <button
                key={f}
                onClick={() => setStudentFilter(f)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${
                  studentFilter === f
                    ? 'border-gray-900 font-semibold'
                    : 'border-gray-300 text-gray-500 hover:border-gray-500'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <hr className="mb-6 border-gray-200" />

          <div className="grid grid-cols-3 gap-6">
            {coursesData.students.map((course, i) => (
              <CourseCard key={i} course={course} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default CoursesSection