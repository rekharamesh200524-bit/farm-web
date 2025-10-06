import React from 'react'

function Irrigation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
            <span className="text-3xl">💧</span>
          </div>
          <h1 className="text-4xl font-bold text-blue-800 mb-4">Crop-Specific Irrigation Methods </h1>
          <p className="text-lg text-blue-600 max-w-2xl mx-auto">
            Scientific water management practices for different crops agro-climatic conditions
          </p>
        </div>

        {/* Paddy */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-blue-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-blue-600 text-xl">🌊</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-800">Paddy</h2>
              <p className="text-blue-600">Traditional flood irrigation with modern water management</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                <span className="mr-2">📅</span>Schedule
              </h3>
              <ul className="text-sm text-blue-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  <span><strong>Initial flooding:</strong> 2-3 inches after planting</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  <span><strong>Vegetative stage:</strong> 1-2 inches maintained</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  <span><strong>Reproductive stage:</strong> 3-4 inches</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  <span><strong>Ripening stage:</strong> Gradual reduction</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                <span className="mr-2">⏱️</span>Frequency
              </h3>
              <ul className="text-sm text-blue-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Continuous standing water for first 45 days
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Intermittent flooding after panicle initiation
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Drain field 15 days before harvest
                </li>
              </ul>
            </div>

            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300">
              <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                <span className="mr-2">💧</span>Water Requirement
              </h3>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-700">1200-1800 mm</div>
                <div className="text-sm text-blue-600 mt-1">per season</div>
              </div>
              <div className="mt-3 bg-white rounded p-2">
                <div className="text-xs text-blue-700">
                  <strong>💡 Tip:</strong> Use SRI method to reduce water usage by 30-40%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Millets */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-amber-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-amber-600 text-xl">🌧️</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-amber-800">Millets</h2>
              <p className="text-amber-600">Drought-resistant crops with supplemental irrigation</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <h3 className="font-semibold text-amber-800 mb-3">Schedule</h3>
              
              <div className="mb-4">
                <h4 className="font-medium text-amber-700 mb-2">Cholam/Sorghum: 3-4 irrigations</h4>
                <ul className="text-sm text-amber-700 space-y-1 ml-4">
                  <li>• 1st: 30 DAS (Days After Sowing)</li>
                  <li>• 2nd: 45 DAS (Flowering)</li>
                  <li>• 3rd: 60 DAS (Grain filling)</li>
                </ul>
              </div>

              <div className="mb-4">
                <h4 className="font-medium text-amber-700 mb-2">Ragi: 2-3 irrigations</h4>
                <ul className="text-sm text-amber-700 space-y-1 ml-4">
                  <li>• Critical stages: Crown root initiation, Flowering</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-amber-700 mb-2">Kambu: 2 irrigations</h4>
                <ul className="text-sm text-amber-700 space-y-1 ml-4">
                  <li>• During dry spells</li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-100 p-4 rounded-lg border border-amber-300">
              <h3 className="font-semibold text-amber-800 mb-3 flex items-center">
                <span className="mr-2">💧</span>Water Requirement
              </h3>
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-amber-700">400-600 mm</div>
                <div className="text-sm text-amber-600 mt-1">annual requirement</div>
              </div>
              
              <div className="bg-white rounded p-3">
                <h4 className="font-medium text-amber-700 mb-2 text-sm">🌱 Best Practices:</h4>
                <ul className="text-xs text-amber-700 space-y-1">
                  <li>• Rainwater harvesting for supplemental irrigation</li>
                  <li>• Mulching to conserve soil moisture</li>
                  <li>• Contour farming in sloped areas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Pulses */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-green-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-green-600 text-xl">💦</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-green-800">Pulses</h2>
              <p className="text-green-600">Water-efficient legume crops with critical irrigation timing</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-800 mb-2">Black Gram: 2-3 irrigations</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• 1st: 25-30 DAS</li>
                <li>• 2nd: 45-50 DAS (Flowering)</li>
              </ul>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-800 mb-2">Green Gram: 2 irrigations</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Pre-flowering stage</li>
                <li>• Pod development stage</li>
              </ul>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-800 mb-2">Bengal Gram: 3-4 irrigations</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Branching stage</li>
                <li>• Flowering stage</li>
                <li>• Pod formation stage</li>
              </ul>
            </div>
          </div>

          <div className="mt-4 bg-green-100 p-4 rounded-lg border border-green-300">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-green-800 flex items-center">
                  <span className="mr-2">💧</span>Water Requirement
                </h3>
                <div className="text-lg font-bold text-green-700">300-500 mm</div>
              </div>
              <div className="text-sm text-green-700">
                <strong>Method:</strong> Furrow/Check Basin Irrigation
              </div>
            </div>
          </div>
        </div>

        {/* Vegetables */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-emerald-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-emerald-600 text-xl">💧</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-emerald-800">Vegetables</h2>
              <p className="text-emerald-600">Drip irrigation recommended for water efficiency</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2 flex items-center">
                  <span className="mr-2">🍅</span>Tomato
                </h4>
                <ul className="text-sm text-emerald-700 space-y-1">
                  <li>• Daily: 30-45 minutes drip</li>
                  <li>• Critical: Flowering, Fruit set</li>
                  <li>• Water: 4-5 liters/plant/day</li>
                </ul>
              </div>

              <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2 flex items-center">
                  <span className="mr-2">🌶️</span>Chillies
                </h4>
                <ul className="text-sm text-emerald-700 space-y-1">
                  <li>• Drip: 30-45 minutes alternate days</li>
                  <li>• Critical: Flowering and Fruit set</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2 flex items-center">
                  <span className="mr-2">🎃</span>Cucurbits
                </h4>
                <ul className="text-sm text-emerald-700 space-y-1">
                  <li>• Drip: 45-60 minutes daily</li>
                  <li>• Critical: Flowering and Fruit development</li>
                </ul>
              </div>

              <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2 flex items-center">
                  <span className="mr-2">🥬</span>Leafy Vegetables
                </h4>
                <ul className="text-sm text-emerald-700 space-y-1">
                  <li>• Daily light irrigation</li>
                  <li>• Sprinkler recommended for uniform growth</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-emerald-100 p-4 rounded-lg border border-emerald-300">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-emerald-800 flex items-center">
                  <span className="mr-2">💧</span>Water Requirement
                </h3>
                <div className="text-lg font-bold text-emerald-700">600-800 mm</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-emerald-700 bg-white px-3 py-1 rounded-full">
                  🚰 Drip Irrigation Recommended
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fruits */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-orange-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-orange-600 text-xl">💦</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-orange-800">Fruits</h2>
              <p className="text-orange-600">Drip/Basin irrigation for optimal fruit development</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                  <span className="mr-2">🥭</span>Mango
                </h4>
                <ul className="text-sm text-orange-700 space-y-1">
                  <li>• Young trees: Weekly irrigation</li>
                  <li>• Pre-flowering (Oct-Nov)</li>
                  <li>• Fruit development (Jan-Mar)</li>
                  <li>• Post-harvest (May-Jun)</li>
                </ul>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                  <span className="mr-2">🍌</span>Banana
                </h4>
                <ul className="text-sm text-orange-700 space-y-1">
                  <li>• High water requirement</li>
                  <li>• Drip: 60-90 minutes daily</li>
                  <li>• Critical: Shooting and Bunch development</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                  <span className="mr-2">🍇</span>Grapes
                </h4>
                <ul className="text-sm text-orange-700 space-y-1">
                  <li>• Drip: 45-60 minutes daily</li>
                  <li>• Critical: Berry growth stage</li>
                  <li>• Reduce water before harvest</li>
                </ul>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                  <span className="mr-2">🥥</span>Coconut
                </h4>
                <ul className="text-sm text-orange-700 space-y-1">
                  <li>• Basin irrigation: Weekly</li>
                  <li>• Drip: 60-75 minutes daily</li>
                  <li>• Critical: Nut development</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-orange-100 p-4 rounded-lg border border-orange-300">
            <div className="text-center">
              <h3 className="font-semibold text-orange-800 flex items-center justify-center">
                <span className="mr-2">💧</span>Water Requirement
              </h3>
              <div className="text-2xl font-bold text-orange-700">800-1200 mm</div>
            </div>
          </div>
        </div>

        {/* Seasonal Guide */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-purple-600 text-xl">🌦️</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-purple-800">Seasonal Irrigation Guide</h2>
              <p className="text-purple-600">Adapt irrigation practices to Tamil Nadu's seasonal patterns</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-red-50 to-orange-100 p-6 rounded-lg border border-orange-200">
              <h3 className="font-bold text-orange-800 mb-4 flex items-center">
                <span className="mr-2">🔥</span>Summer (Feb-May)
              </h3>
              <ul className="text-sm text-orange-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Daily irrigation for vegetables
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Frequent watering for fruits
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Mulching recommended
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Early morning/late evening irrigation
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-lg border border-blue-200">
              <h3 className="font-bold text-blue-800 mb-4 flex items-center">
                <span className="mr-2">🌧️</span>Monsoon (Jun-Sep)
              </h3>
              <ul className="text-sm text-blue-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Supplemental irrigation only
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Monitor soil moisture regularly
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Proper drainage essential
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                  Rainwater harvesting opportunities
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Water Conservation Tips */}
        <div className="mt-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="mr-3">💡</span>
            Water Conservation Tips for Tamil Nadu Farmers
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Use drip irrigation for water-intensive crops',
              'Practice mulching to reduce evaporation',
              'Implement rainwater harvesting systems',
              'Adopt SRI method for paddy cultivation',
              'Use soil moisture sensors for precision irrigation',
              'Schedule irrigation during early morning hours'
            ].map((tip, index) => (
              <div key={index} className="flex items-start">
                <span className="text-lg mr-2">💧</span>
                <p className="text-sm opacity-90">{tip}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Irrigation