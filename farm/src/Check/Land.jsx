import React from 'react'

function Land() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-green-50 to-amber-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-amber-600 to-green-600 rounded-full mb-6">
            <span className="text-3xl">🌱</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            Complete Land Assessment Guide
          </h1>
          <p className="text-xl text-amber-800 max-w-3xl mx-auto leading-relaxed">
            Master the first and most crucial step in farming - understanding your land's potential and limitations
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 border border-amber-200">
          <div className="flex items-start space-x-4">
            <div className="bg-amber-100 p-3 rounded-lg">
              <span className="text-2xl">💡</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-amber-900 mb-4">Why Land Assessment Matters</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Land assessment is the foundation of successful farming. A thorough evaluation helps you understand 
                your land's unique characteristics, avoid common pitfalls, and maximize your crop yield potential.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Main Content */}
          <div className="space-y-12">
            
            {/* Soil Testing Section */}
            <section className="bg-white rounded-2xl shadow-lg overflow-hidden border border-amber-200">
              <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">🔬</span>
                  Soil Testing & Analysis
                </h2>
              </div>
              <div className="p-6">
                
                {/* pH Testing */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-amber-900 mb-4 flex items-center">
                    <span className="w-3 h-3 bg-amber-500 rounded-full mr-3"></span>
                    pH Level Testing
                  </h3>
                  <div className="bg-amber-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-amber-800 mb-2">What is pH?</h4>
                    <p className="text-gray-700 mb-3">
                      Measures soil acidity/alkalinity on scale 0-14. Ideal range for most crops: <strong>6.0-7.0</strong>
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-amber-800 mb-3">Testing Methods:</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          <span><strong>Home Test Kit:</strong> Simple color-changing strips</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          <span><strong>Digital Meter:</strong> Electronic pH reader</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          <span><strong>Lab Analysis:</strong> Most accurate</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-amber-800 mb-3">pH Adjustment:</h4>
                      <div className="space-y-2">
                        <div className="flex items-center p-2 bg-red-50 rounded">
                          <span className="text-red-600 mr-2">🟢</span>
                          <span className="text-sm"><strong>Too Acidic (pH {'<'} 6.0):</strong> Add agricultural lime</span>
                        </div>
                        <div className="flex items-center p-2 bg-yellow-50 rounded">
                          <span className="text-yellow-600 mr-2">🟡</span>
                          <span className="text-sm"><strong>Too Alkaline (pH {'>'} 7.5):</strong> Add sulfur or organic matter</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Soil Composition */}
                <div>
                  <h3 className="text-xl font-semibold text-amber-900 mb-4 flex items-center">
                    <span className="w-3 h-3 bg-amber-500 rounded-full mr-3"></span>
                    Soil Composition Analysis
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-4 mb-6">
                    {[
                      {
                        icon: "🏺",
                        type: "Clay Soil",
                        desc: "Heavy, sticky when wet",
                        pros: "Nutrient-rich, holds water well",
                        cons: "Poor drainage, hard when dry"
                      },
                      {
                        icon: "🏖️",
                        type: "Sandy Soil", 
                        desc: "Gritty, drains quickly",
                        pros: "Good drainage, warms quickly",
                        cons: "Low nutrients, dries fast"
                      },
                      {
                        icon: "🌿",
                        type: "Loamy Soil",
                        desc: "Perfect balance",
                        pros: "Ideal for most crops",
                        cons: "Rare to find naturally"
                      }
                    ].map((soil, index) => (
                      <div key={index} className="bg-gradient-to-r from-amber-50 to-green-50 rounded-lg p-4 border border-amber-200">
                        <div className="flex items-start space-x-3">
                          <span className="text-2xl">{soil.icon}</span>
                          <div className="flex-1">
                            <h5 className="font-semibold text-amber-900">{soil.type}</h5>
                            <p className="text-sm text-gray-600 mb-2">{soil.desc}</p>
                            <div className="flex text-xs">
                              <span className="text-green-600 mr-4">✅ {soil.pros}</span>
                              <span className="text-amber-600">⚠️ {soil.cons}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Jar Test Method */}
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-3">Simple Jar Test Method:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-gray-700">
                      <li>Fill jar with 1/3 soil + 2/3 water</li>
                      <li>Shake well and let settle for 24 hours</li>
                      <li>Measure layers: sand (bottom), silt (middle), clay (top)</li>
                    </ol>
                  </div>
                </div>
              </div>
            </section>

            {/* Water Source Section */}
            <section className="bg-white rounded-2xl shadow-lg overflow-hidden border border-amber-200">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">💧</span>
                  Water Source Availability
                </h2>
              </div>
              <div className="p-6">
                
                {/* Water Sources */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-amber-900 mb-4">Available Sources:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: "🚰", source: "Municipal Water", pros: "Reliable, treated", cons: "Costly, chlorine" },
                      { icon: "💦", source: "Well Water", pros: "Free, consistent", cons: "Testing needed" },
                      { icon: "🌧️", source: "Rainwater", pros: "Free, ideal for plants", cons: "Seasonal" },
                      { icon: "🏞️", source: "Surface Water", pros: "Abundant, natural", cons: "Contamination risk" }
                    ].map((water, index) => (
                      <div key={index} className="bg-amber-50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <span className="text-2xl mr-3">{water.icon}</span>
                          <h4 className="font-semibold text-amber-900">{water.source}</h4>
                        </div>
                        <div className="text-sm">
                          <p className="text-green-600">✅ {water.pros}</p>
                          <p className="text-amber-600">⚠️ {water.cons}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Water Calculation */}
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Water Requirement Formula:</h4>
                  <div className="text-center bg-white rounded p-4 mb-3">
                    <code className="text-lg font-mono text-blue-700">
                      [Farm Area] × [Crop Water Need] × [Climate Factor] = Daily Water Need
                    </code>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <h5 className="font-semibold text-blue-700 mb-2">Water Needs (per sq.ft):</h5>
                      <div className="space-y-1">
                        <p>💧 <strong>High:</strong> 0.5-1 gallon</p>
                        <p>💧 <strong>Medium:</strong> 0.25-0.5 gallon</p>
                        <p>💧 <strong>Low:</strong> 0.1-0.25 gallon</p>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold text-blue-700 mb-2">Climate Factors:</h5>
                      <div className="space-y-1">
                        <p>• Hot & Dry: ×1.5</p>
                        <p>• Moderate: ×1.0</p>
                        <p>• Cool & Humid: ×0.7</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Additional Sections */}
          <div className="space-y-12">
            
            {/* Sunlight Section */}
            <section className="bg-white rounded-2xl shadow-lg overflow-hidden border border-amber-200">
              <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">☀️</span>
                  Sunlight Exposure Mapping
                </h2>
              </div>
              <div className="p-6">
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-amber-900 mb-4">Sunlight Requirements:</h3>
                  <div className="space-y-4">
                    {[
                      { icon: "🌞", type: "Full Sun (6-8+ hours)", crops: "Tomatoes, peppers, corn, squash, fruit trees" },
                      { icon: "🌤️", type: "Partial Sun (4-6 hours)", crops: "Lettuce, spinach, kale, carrots, radishes" },
                      { icon: "🌥️", type: "Shade (2-4 hours)", crops: "Mint, parsley, chives, mushrooms" }
                    ].map((light, index) => (
                      <div key={index} className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                        <div className="flex items-center mb-2">
                          <span className="text-2xl mr-3">{light.icon}</span>
                          <h4 className="font-semibold text-amber-900">{light.type}</h4>
                        </div>
                        <p className="text-sm text-gray-700">{light.crops}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mapping Method */}
                <div className="bg-amber-50 rounded-lg p-4">
                  <h4 className="font-semibold text-amber-800 mb-3">Mapping Method:</h4>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>Draw your land layout on paper</li>
                    <li>Observe every 2 hours from 6 AM to 6 PM</li>
                    <li>Mark sunny vs shady areas</li>
                    <li>Repeat for 3 consecutive days</li>
                  </ol>
                </div>
              </div>
            </section>

            {/* Drainage Section */}
            <section className="bg-white rounded-2xl shadow-lg overflow-hidden border border-amber-200">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">🚰</span>
                  Drainage Evaluation
                </h2>
              </div>
              <div className="p-6">
                
                {/* Percolation Test */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-amber-900 mb-4">Percolation Test:</h3>
                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-blue-800 mb-3">Test Steps:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-gray-700">
                      <li>Dig hole: 1 ft × 1 ft × 1 ft</li>
                      <li>Fill with water and let drain completely</li>
                      <li>Refill and measure drainage time</li>
                    </ol>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {[
                      { time: "< 2 hours", type: "Fast Drainage", soil: "Sandy soil" },
                      { time: "2-6 hours", type: "Good Drainage", soil: "Ideal for crops" },
                      { time: "6-12 hours", type: "Slow Drainage", soil: "Clay soil" },
                      { time: "> 12 hours", type: "Poor Drainage", soil: "Needs improvement" }
                    ].map((drain, index) => (
                      <div key={index} className="bg-white rounded-lg p-3 border border-blue-200 text-center">
                        <div className="text-blue-700 font-bold text-lg">{drain.time}</div>
                        <div className="text-amber-900 font-semibold">{drain.type}</div>
                        <div className="text-gray-600 text-xs">{drain.soil}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Improvement Techniques */}
                <div>
                  <h3 className="text-xl font-semibold text-amber-900 mb-4">Improvement Techniques:</h3>
                  <div className="space-y-3">
                    {[
                      { method: "French Drains", cost: "Medium", effect: "High" },
                      { method: "Raised Beds", cost: "Low", effect: "Medium" },
                      { method: "Organic Matter", cost: "Low", effect: "Slow but lasting" }
                    ].map((tech, index) => (
                      <div key={index} className="flex justify-between items-center bg-green-50 p-3 rounded-lg">
                        <span className="font-semibold text-amber-900">{tech.method}</span>
                        <div className="text-sm text-gray-600">
                          <span>Cost: {tech.cost}</span>
                          <span className="mx-2">•</span>
                          <span>Effect: {tech.effect}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Assessment Checklist */}
            <section className="bg-gradient-to-r from-amber-600 to-green-600 rounded-2xl shadow-lg p-6 text-white">
              <h2 className="text-2xl font-bold mb-6 text-center">📊 Quick Assessment Checklist</h2>
              <div className="space-y-4">
                {[
                  "Soil Test Completed (pH, type, nutrients)",
                  "Sunlight Map Created (full sun, partial shade, full shade areas)",
                  "Water Sources Identified (primary, backup, capacity)",
                  "Drainage Evaluated (rate, improvements needed)"
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 border-2 border-white rounded flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-sm"></div>
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <button className="bg-white text-amber-700 font-bold py-3 px-8 rounded-lg hover:bg-amber-50 transition-colors">
                  Download Complete Checklist
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Success Tip */}
        
        </div>
      </div>
  )
}

export default Land