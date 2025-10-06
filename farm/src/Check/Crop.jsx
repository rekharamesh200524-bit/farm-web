function Crop() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-6 shadow-lg">
            <span className="text-3xl">🌱</span>
          </div>
          <h1 className="text-4xl font-bold text-green-800 mb-4">
            Beginner Crop Selection Guide
          </h1>
          <p className="text-xl text-green-700 max-w-2xl mx-auto">
            Start smart with easy-to-grow crops perfect for new farmers
          </p>
        </div>

        {/* Main Content - Single Column Layout */}
        <div className="space-y-8">
          
          {/* Start with Easy Crops Section */}
          <section className="bg-white rounded-2xl shadow-lg border border-green-200 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <span className="text-3xl mr-3">🎯</span>
                Start with 3-5 Easy Crops
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    icon: "🥬",
                    name: "Lettuce & Spinach",
                    duration: "30-45 days",
                    difficulty: "Very Easy",
                    tips: "Can harvest leaves multiple times",
                    bestFor: "Containers & small spaces"
                  },
                  {
                    icon: "🔴",
                    name: "Radishes",
                    duration: "25-30 days",
                    difficulty: "Easy",
                    tips: "Great for quick results & confidence",
                    bestFor: "Beginner motivation"
                  },
                  {
                    icon: "🌱",
                    name: "Green Beans",
                    duration: "50-60 days",
                    difficulty: "Easy",
                    tips: "Keep picking for continuous production",
                    bestFor: "Vertical gardening"
                  },
                  {
                    icon: "🥒",
                    name: "Zucchini",
                    duration: "45-55 days",
                    difficulty: "Easy",
                    tips: "Just 1-2 plants feed a family",
                    bestFor: "High yield beginners"
                  },
                  {
                    icon: "🌿",
                    name: "Basil & Mint",
                    duration: "30-60 days",
                    difficulty: "Very Easy",
                    tips: "Grows quickly, hard to kill",
                    bestFor: "Containers & windowsills"
                  },
                  {
                    icon: "🍅",
                    name: "Cherry Tomatoes",
                    duration: "60-70 days",
                    difficulty: "Medium",
                    tips: "Continuous harvest all season",
                    bestFor: "Backyard gardens"
                  }
                ].map((crop, index) => (
                  <div key={index} className="bg-green-50 rounded-xl p-4 border border-green-200 hover:shadow-md transition-all">
                    <div className="text-center mb-3">
                      <span className="text-3xl">{crop.icon}</span>
                    </div>
                    <h3 className="font-bold text-green-800 text-lg text-center mb-2">{crop.name}</h3>
                    <div className="space-y-2 text-sm text-gray-700">
                      <div className="flex justify-between">
                        <span className="font-semibold text-green-700">Duration:</span>
                        <span>{crop.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-green-700">Difficulty:</span>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">{crop.difficulty}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-green-700">Tip:</span>
                        <p className="text-xs mt-1">{crop.tips}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-green-700">Best For:</span>
                        <p className="text-xs mt-1">{crop.bestFor}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Climate Suitability Section */}
          <section className="bg-white rounded-2xl shadow-lg border border-emerald-200 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-6">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <span className="text-3xl mr-3">🌤️</span>
                Consider Local Climate Suitability
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-green-800 mb-4">Temperature-Based Selection</h3>
                  <div className="space-y-4">
                    {[
                      {
                        temp: "Cool Weather (15-25°C)",
                        crops: "Lettuce, Spinach, Peas, Carrots",
                        season: "Oct-Feb",
                        tip: "Plant when nights are cool"
                      },
                      {
                        temp: "Warm Weather (25-35°C)",
                        crops: "Tomatoes, Beans, Cucumbers, Basil",
                        season: "Mar-Jun",
                        tip: "Needs regular watering"
                      },
                      {
                        temp: "Hot Weather (30-40°C)",
                        crops: "Okra, Eggplant, Chillies, Amaranth",
                        season: "Jun-Sep",
                        tip: "Provide afternoon shade"
                      }
                    ].map((climate, index) => (
                      <div key={index} className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                        <h4 className="font-bold text-green-800 mb-2">{climate.temp}</h4>
                        <p className="text-sm text-gray-700 mb-2"><strong>Crops:</strong> {climate.crops}</p>
                        <div className="flex justify-between text-xs">
                          <span className="text-green-700">📅 {climate.season}</span>
                          <span className="text-emerald-700">💡 {climate.tip}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-green-800 mb-4">Regional Adaptation</h3>
                  <div className="space-y-4">
                    {[
                      {
                        region: "Coastal Areas",
                        crops: "Coconut, Banana, Cashew",
                        challenges: "Salt spray, high humidity",
                        solution: "Windbreaks, salt-tolerant varieties"
                      },
                      {
                        region: "Hilly Regions",
                        crops: "Potato, Cabbage, Tea, Coffee",
                        challenges: "Cool temperatures, slopes",
                        solution: "Terrace farming, cold-resistant crops"
                      },
                      {
                        region: "Plains & Valleys",
                        crops: "Rice, Sugarcane, Vegetables",
                        challenges: "Heat, water management",
                        solution: "Irrigation, shade nets"
                      }
                    ].map((region, index) => (
                      <div key={index} className="bg-lime-50 rounded-lg p-4 border border-lime-200">
                        <h4 className="font-bold text-green-800 mb-2">{region.region}</h4>
                        <p className="text-sm text-gray-700 mb-2"><strong>Best Crops:</strong> {region.crops}</p>
                        <div className="text-xs space-y-1">
                          <p className="text-amber-700">⚠️ {region.challenges}</p>
                          <p className="text-green-700">✅ {region.solution}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Seasonal Rotation Section */}
          <section className="bg-white rounded-2xl shadow-lg border border-lime-200 overflow-hidden">
            <div className="bg-gradient-to-r from-lime-500 to-green-500 p-6">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <span className="text-3xl mr-3">🔄</span>
                Plan for Seasonal Rotation
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-green-800 mb-4">Annual Rotation Plan</h3>
                  <div className="space-y-4">
                    {[
                      {
                        season: "Season 1 (Jan-Apr)",
                        crops: "Tomatoes, Cucumbers, Beans",
                        soilBenefit: "Adds nitrogen, organic matter",
                        nextCrop: "Follow with leafy greens"
                      },
                      {
                        season: "Season 2 (May-Aug)",
                        crops: "Okra, Brinjal, Chillies",
                        soilBenefit: "Deep roots break soil",
                        nextCrop: "Follow with root vegetables"
                      },
                      {
                        season: "Season 3 (Sep-Dec)",
                        crops: "Spinach, Carrots, Radishes",
                        soilBenefit: "Light feeders, soil rest",
                        nextCrop: "Follow with legumes"
                      }
                    ].map((rotation, index) => (
                      <div key={index} className="bg-lime-50 rounded-lg p-4 border border-lime-300">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-green-800">{rotation.season}</h4>
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Season {index + 1}</span>
                        </div>
                        <p className="text-sm text-gray-700 mb-2"><strong>Crops:</strong> {rotation.crops}</p>
                        <div className="text-xs space-y-1">
                          <p className="text-green-700">🌱 {rotation.soilBenefit}</p>
                          <p className="text-blue-700">➡️ {rotation.nextCrop}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-green-800 mb-4">Rotation Benefits</h3>
                  <div className="space-y-4">
                    {[
                      {
                        benefit: "Pest & Disease Control",
                        description: "Breaks pest life cycles naturally",
                        icon: "🐛"
                      },
                      {
                        benefit: "Soil Health",
                        description: "Different crops use different nutrients",
                        icon: "🌿"
                      },
                      {
                        benefit: "Weed Management",
                        description: "Different crops suppress different weeds",
                        icon: "🌱"
                      },
                      {
                        benefit: "Better Yields",
                        description: "Prevents soil exhaustion",
                        icon: "📈"
                      }
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3 bg-green-50 rounded-lg p-4">
                        <div className="bg-white p-2 rounded-lg border border-green-200">
                          <span className="text-lg">{benefit.icon}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-green-800">{benefit.benefit}</h4>
                          <p className="text-sm text-gray-700 mt-1">{benefit.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        
    
      </div>
    </div>
  )
}

export default Crop