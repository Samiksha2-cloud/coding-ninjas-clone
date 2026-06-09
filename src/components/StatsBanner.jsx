import react, { useState } from 'react'

const stats = [
    {
        icon: "📚",
        iconBg : "bg-purple-500",
        number: "1.5 lac+",
        label: "learners",
        sub: "cracked dream roles at top tech companies",

    },
    {
        icon: "👔",
        iconBg : "bg-green-500",
        number: "1,400 Alumini in MAANG",
        label: " Alumini",
        sub: "& more in 103/111 Unicorns",

    },
    {
        icon: "₹",
        iconBg : "bg-pink-500",
        number: "1 Cr+",
        label: " highest CTC",
        sub: "after completing the course",

    },
    {
        icon: "📈",
        iconBg : "bg-blue-500",
        number: "128% average hike",
        label: " average hike",
        sub: "via our placement cell",

    },
]

const StatsBanner = () => {
  const [active, setActive] = useState(0)

  return (
    <section className="bg-gray-950 py-24 px-8 text-center">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h2 className="text-white text-5xl font-bold mb-20">
          10 years of transforming tech careers
        </h2>

        {/* Icon */}
        <div className={`w-16 h-16 ${stats[active].iconBg} rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-6`}>
          {stats[active].icon}
        </div>

        {/* Stat */}
        <h3 className="text-white text-6xl font-bold mb-4">
          {stats[active].number} {stats[active].label}
        </h3>
        <p className="text-gray-400 text-lg mb-12">{stats[active].sub}</p>

       
       {/* Navigation */}
        <div className="flex justify-center items-center gap-6 mb-12">
        <button
            onClick={() => setActive((active - 1 + stats.length) % stats.length)}
            className="w-10 h-10 rounded-full border border-gray-600 text-gray-400 hover:border-white hover:text-white transition-all"
        >
            ‹
        </button>

        {stats.map((_, i) => (
            <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${
                active === i ? 'bg-white w-6' : 'bg-gray-600 w-2'
            }`}
            />
        ))}

        <button
            onClick={() => setActive((active + 1) % stats.length)}
            className="w-10 h-10 rounded-full border border-gray-600 text-gray-400 hover:border-white hover:text-white transition-all"
        >
            ›
        </button>
        </div>

                {/* Explore Button */}
                <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
                Explore offerings ⬆
                </button>

            </div>
            </section>
        )
        }

export default StatsBanner