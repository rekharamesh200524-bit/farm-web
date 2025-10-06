function Calendar() {
  const seasons = [
    {
      name: "Kharif 🌧️",
      period: "June/July to Sept/Oct",
      description: "Sow with onset of monsoon; rain-fed crops dominate",
      color: "from-blue-500 to-teal-500",
      icon: "🌾"
    },
    {
      name: "Rabi ❄️", 
      period: "Oct/Nov to Mar/Apr",
      description: "Sown after monsoon; relies on residual soil moisture + irrigation",
      color: "from-purple-500 to-indigo-500",
      icon: "🌾"
    },
    {
      name: "Zaid ☀️",
      period: "Mar to June",
      description: "Short-season, irrigated crops / vegetable nurseries / offseason crops",
      color: "from-amber-500 to-orange-500",
      icon: "🥒"
    }
  ];

  const monthlyActivities = [
    {
      month: "January",
      emoji: "⛄",
      activities: [
        "Rabi: Wheat, barley, mustard, peas — active vegetative growth",
        "Vegetables: cauliflower, cabbage, spinach — harvesting & transplanting",
        "Tasks: fertilizer top-up (N), irrigation scheduling, pest scouting"
      ],
      theme: "bg-gradient-to-br from-blue-100 to-cyan-100"
    },
    {
      month: "February", 
      emoji: "💮",
      activities: [
        "Rabi: nearing maturity for wheat & mustard — begin harvesting late Feb–Mar",
        "Start sowing short-duration summer vegetables",
        "Tasks: harvest, thresh, post-harvest drying/storage"
      ],
      theme: "bg-gradient-to-br from-pink-100 to-purple-100"
    },
    {
      month: "March",
      emoji: "🌸",
      activities: [
        "Rabi harvest continues (wheat, barley)",
        "Zaid sowing begins: watermelon, muskmelon, cucumber, okra, vegetables",
        "Tasks: land prep for Kharif, seedbeds for nursery"
      ],
      theme: "bg-gradient-to-br from-green-100 to-emerald-100"
    },
    {
      month: "April",
      emoji: "🌻",
      activities: [
        "Zaid crops grow; transplant rice nurseries begin",
        "Tasks: irrigation, pest management, prepare irrigation channels for Kharif"
      ],
      theme: "bg-gradient-to-br from-yellow-100 to-amber-100"
    },
    {
      month: "May",
      emoji: "☀️",
      activities: [
        "Zaid harvests (many vegetables, melons) mid/late May",
        "Final nursery prep for rice in many states",
        "Tasks: market Zaid produce, soil moisture conservation"
      ],
      theme: "bg-gradient-to-br from-orange-100 to-red-100"
    },
    {
      month: "June",
      emoji: "🌧️",
      activities: [
        "Kharif sowing starts with onset of monsoon: paddy, maize, soybean, cotton, millets",
        "Tasks: transplant rice, sow maize/soybean after first rains, fertilizer basal"
      ],
      theme: "bg-gradient-to-br from-teal-100 to-blue-100"
    },
    {
      month: "July",
      emoji: "🌊",
      activities: [
        "Peak Kharif sowing / early growth: paddy tillering, maize emergence",
        "Tasks: gap-filling, weed control, apply first top-dress N where needed"
      ],
      theme: "bg-gradient-to-br from-blue-100 to-indigo-100"
    },
    {
      month: "August",
      emoji: "🌿",
      activities: [
        "Kharif crop establishment & vegetative growth; pest/disease vigilance",
        "Intercultural operations (weeding, earthing-up for cotton)",
        "Tasks: split fertilizer applications, check drainage in heavy rains"
      ],
      theme: "bg-gradient-to-br from-emerald-100 to-green-100"
    },
    {
      month: "September",
      emoji: "🌾",
      activities: [
        "Kharif crops start reproductive stages: flowering & grain filling",
        "Begin harvesting early paddy and millets in Oct",
        "Tasks: apply last fertilizer doses, prepare for harvest"
      ],
      theme: "bg-gradient-to-br from-lime-100 to-yellow-100"
    },
    {
      month: "October",
      emoji: "🍂",
      activities: [
        "Kharif harvest continues (rice, maize, cotton, pulses)",
        "Rabi sowing begins (wheat, barley, mustard, chickpea)",
        "Tasks: post-harvest drying, stubble management, sow Rabi"
      ],
      theme: "bg-gradient-to-br from-amber-100 to-orange-100"
    },
    {
      month: "November",
      emoji: "🍁",
      activities: [
        "Major Rabi sowing window (wheat, gram/chickpea, mustard)",
        "Tasks: seed treatment, timely sowing for wheat, start irrigation if needed"
      ],
      theme: "bg-gradient-to-br from-orange-100 to-red-100"
    },
    {
      month: "December",
      emoji: "🎄",
      activities: [
        "Rabi crops establish and enter vegetative growth (wheat tillering)",
        "Protected cultivation for off-season vegetables",
        "Tasks: irrigation management, basal fertilizers, frost protection"
      ],
      theme: "bg-gradient-to-br from-cyan-100 to-blue-100"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-yellow-100 to-blue-300 py-8 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-10 left-10 text-6xl opacity-20 animate-bounce">🌾</div>
      <div className="absolute top-20 right-20 text-4xl opacity-30 animate-pulse">🌻</div>
      <div className="absolute bottom-20 left-20 text-5xl opacity-25 animate-pulse delay-1000">🌽</div>
      <div className="absolute bottom-10 right-10 text-6xl opacity-20 animate-bounce delay-500">🚜</div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-white/80 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-2xl border border-white/50">
            <h1 className="text-5xl font-black bg-gradient-to-r from-green-600 via-yellow-500 to-blue-600 bg-clip-text text-transparent mb-4">
              🌱 Agricultural Calendar
            </h1>
            <p className="text-lg text-gray-700 font-medium max-w-2xl mx-auto">
              Your vibrant guide to seasonal farming activities throughout the year
            </p>
          </div>
        </div>

        {/* Seasons Overview */}
        <div className="mb-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50 mb-8">
            <h2 className="text-3xl font-black text-center mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Farming Seasons
            </h2>
            <p className="text-center text-gray-600 mb-8">Three distinct seasons guide India's agricultural rhythm</p>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {seasons.map((season, index) => (
                <div 
                  key={season.name}
                  className={`bg-gradient-to-br ${season.color} rounded-2xl p-1 shadow-2xl transform hover:scale-105 transition-transform duration-300`}
                >
                  <div className="bg-white rounded-xl p-6 h-full">
                    <div className="text-4xl mb-4 text-center">{season.icon}</div>
                    <h3 className="text-2xl font-black text-gray-800 text-center mb-3">{season.name}</h3>
                    <div className="text-center mb-4">
                      <span className="bg-gradient-to-r from-gray-800 to-gray-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                        {season.period}
                      </span>
                    </div>
                    <p className="text-gray-600 text-center leading-relaxed">{season.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Activities */}
        <div>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
            <h2 className="text-3xl font-black text-center mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              📅 Monthly Farming Guide
            </h2>
            <p className="text-center text-gray-600 mb-12">Detailed activities and tasks for each month</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {monthlyActivities.map((monthData) => (
                <div 
                  key={monthData.month}
                  className={`${monthData.theme} rounded-2xl p-1 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105`}
                >
                  <div className="bg-white/90 rounded-xl p-5 h-full backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-black text-gray-800">{monthData.month}</h3>
                      <span className="text-2xl">{monthData.emoji}</span>
                    </div>
                    <ul className="space-y-3">
                      {monthData.activities.map((activity, index) => (
                        <li 
                          key={index}
                          className="flex items-start space-x-2 text-gray-700 group"
                        >
                          <span className="text-green-500 mt-1 transform group-hover:scale-125 transition-transform">▸</span>
                          <span className="text-sm leading-relaxed font-medium group-hover:text-gray-900 transition-colors">
                            {activity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-1 shadow-2xl">
            <div className="bg-white rounded-xl p-6">
              <h4 className="font-black text-xl text-gray-800 mb-3">🌍 Regional Variations</h4>
              <p className="text-gray-600 font-medium">
                This calendar provides a general overview. Specific timing may vary by region, 
                climate conditions, and local agricultural practices.
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Bottom */}
        <div className="text-center mt-12">
          <div className="inline-flex space-x-4 text-2xl opacity-50">
            <span>🌾</span>
            <span>🚜</span>
            <span>🌻</span>
            <span>🌽</span>
            <span>🍅</span>
            <span>🥦</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Calendar;