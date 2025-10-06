import React from 'react'
function Plan() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <span className="text-3xl">🌱</span>
          </div>
          <h1 className="text-4xl font-bold text-green-800 mb-4">90-Day Quick Start Gardening Plan</h1>
          <p className="text-lg text-green-600 max-w-2xl mx-auto">
            A complete beginner's guide to starting your garden and harvesting in just 90 days
          </p>
        </div>

        {/* Overview Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-green-200">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-amber-600">📅</span>
            </div>
            <h2 className="text-2xl font-bold text-amber-800">Overview</h2>
          </div>
        </div>

        {/* Month 1: Foundation */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-green-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-green-600 text-xl">🌿</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-green-800">Month 1: Foundation Building</h2>
              <p className="text-green-600">Establish your garden's strong foundation</p>
            </div>
          </div>

          {/* Week 1-2 */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center">
              <span className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center mr-2 text-sm">1</span>
              Week 1-2: Soil Preparation & Testing
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <span className="mr-2">🌱</span>Days 1-3: Garden Setup
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Choose optimal location (6-8 hours sunlight)</li>
                  <li>• Measure and mark garden beds</li>
                  <li>• Clear debris and remove weeds</li>
                  <li>• Set up compost area</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <span className="mr-2">🧪</span>Days 4-7: Soil Testing
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Test soil pH (ideal: 6.0-7.0)</li>
                  <li>• Check soil texture and drainage</li>
                  <li>• Send soil sample for analysis</li>
                  <li>• Document baseline conditions</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <span className="mr-2">🔄</span>Days 8-14: Soil Enrichment
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Add compost (2-3 inches)</li>
                  <li>• Incorporate organic matter</li>
                  <li>• Adjust pH if needed</li>
                  <li>• Mix in organic fertilizer</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Week 3-4 */}
          <div>
            <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center">
              <span className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center mr-2 text-sm">2</span>
              Week 3-4: Seed Starting Indoors
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <span className="mr-2">📦</span>Days 15-17: Gather Supplies
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Seed starting trays</li>
                  <li>• Quality seed starting mix</li>
                  <li>• Seeds: tomatoes, peppers, broccoli</li>
                  <li>• Grow lights or sunny windowsill</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <span className="mr-2">💡</span>Days 22-28: Early Care
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Maintain 65-75°F temperature</li>
                  <li>• Provide 14-16 hours of light daily</li>
                  <li>• Keep soil moist but not soggy</li>
                  <li>• Thin seedlings if overcrowded</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Month 2: Planting */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-blue-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-blue-600 text-xl">🪴</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-800">Month 2: Planting Phase</h2>
              <p className="text-blue-600">Transition plants outdoors and expand your garden</p>
            </div>
          </div>

          {/* Week 1-2 */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-blue-700 mb-4 flex items-center">
              <span className="w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-2 text-sm">3</span>
              Week 1-2: Transplant Seedlings
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <span className="mr-2">🌤️</span>Days 29-31: Hardening Off
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Gradually expose to outdoors</li>
                  <li>• Start with 2-3 hours in shade</li>
                  <li>• Increase time and sun exposure</li>
                  <li>• Protect from harsh conditions</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <span className="mr-2">🪴</span>Days 32-35: Preparation
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Prepare planting holes</li>
                  <li>• Water seedlings thoroughly</li>
                  <li>• Choose cloudy day for transplant</li>
                  <li>• Have row covers ready</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <span className="mr-2">🌿</span>Days 36-42: Transplanting
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Plant tomatoes, peppers, broccoli</li>
                  <li>• Space according to variety needs</li>
                  <li>• Water immediately after planting</li>
                  <li>• Apply light mulch around plants</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Week 3-4 */}
          <div>
            <h3 className="text-xl font-semibold text-blue-700 mb-4 flex items-center">
              <span className="w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-2 text-sm">4</span>
              Week 3-4: Direct Sowing Easy Crops
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <span className="mr-2">🌱</span>Days 43-49: Fast-Growing Vegetables
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Direct sow: lettuce, radishes, carrots</li>
                  <li>• Plant: bush beans, spinach, kale</li>
                  <li>• Sow successions every 2 weeks</li>
                  <li>• Install plant markers</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <span className="mr-2">💧</span>Days 50-56: Establishment Care
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Install drip irrigation</li>
                  <li>• Apply 2-3 inch mulch layer</li>
                  <li>• Set up trellises for climbing plants</li>
                  <li>• Monitor for pest activity</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Month 3: Growth & Harvest */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-amber-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-amber-600 text-xl">🌻</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-amber-800">Month 3: Growth & Harvest</h2>
              <p className="text-amber-600">Maintain your garden and enjoy the rewards</p>
            </div>
          </div>

          {/* Maintenance */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-amber-700 mb-4 flex items-center">
              <span className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center mr-2 text-sm">5</span>
              Week 1-4: Maintenance & Pest Control
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center">
                  <span className="mr-2">🔍</span>Weekly Monitoring
                </h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>• Check soil moisture daily</li>
                  <li>• Inspect for pests</li>
                  <li>• Monitor plant growth</li>
                  <li>• Note deficiencies</li>
                </ul>
              </div>
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center">
                  <span className="mr-2">💧</span>Watering
                </h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>• Deep watering 1-2x/week</li>
                  <li>• Early morning preferred</li>
                  <li>• Adjust for rainfall</li>
                  <li>• Use finger test</li>
                </ul>
              </div>
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center">
                  <span className="mr-2">🐛</span>Pest Management
                </h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>• Handpick larger pests</li>
                  <li>• Use organic solutions</li>
                  <li>• Introduce beneficial insects</li>
                  <li>• Install barriers</li>
                </ul>
              </div>
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center">
                  <span className="mr-2">🌿</span>Nutrients
                </h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>• Side-dress with compost</li>
                  <li>• Apply organic fertilizers</li>
                  <li>• Foliar feed seaweed</li>
                  <li>• Monitor growth</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Harvest */}
          <div>
            <h3 className="text-xl font-semibold text-amber-700 mb-4 flex items-center">
              <span className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center mr-2 text-sm">🎉</span>
              End of Month: First Harvest!
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2">Harvest Timeline</h4>
                <ul className="text-sm text-amber-700 space-y-2">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-400 rounded-full mr-2"></span>
                    Day 70-80: Radishes, leafy greens
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-400 rounded-full mr-2"></span>
                    Day 80-90: Bush beans, young carrots
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-400 rounded-full mr-2"></span>
                    Day 90+: Early tomatoes, peppers
                  </li>
                </ul>
              </div>
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2">Success Evaluation</h4>
                <ul className="text-sm text-amber-700 space-y-2">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-400 rounded-full mr-2"></span>
                    Document yields and quality
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-400 rounded-full mr-2"></span>
                    Note what worked well
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-400 rounded-full mr-2"></span>
                    Plan for next cycle
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Success Checklist */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-green-200">
          <h2 className="text-2xl font-bold text-green-800 mb-6 flex items-center">
            <span className="mr-3">📋</span>
            Quick-Start Success Checklist
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-green-700 mb-3 flex items-center">
                <span className="mr-2">✅</span>Essential Supplies
              </h3>
              <div className="space-y-2">
                {['Garden gloves and tools', 'Quality seeds and seedlings', 'Compost and organic fertilizer', 'Mulch and irrigation supplies', 'Pest management tools'].map((item, index) => (
                  <label key={index} className="flex items-center text-sm text-green-700">
                    <input type="checkbox" className="mr-2 rounded text-green-600 focus:ring-green-500" />
                    {item}
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-green-700 mb-3 flex items-center">
                <span className="mr-2">✅</span>Weekly Tasks
              </h3>
              <div className="space-y-2">
                {['Water deeply 1-2 times', 'Weed regularly', 'Monitor plant health', 'Harvest ripe produce', 'Record observations'].map((item, index) => (
                  <label key={index} className="flex items-center text-sm text-green-700">
                    <input type="checkbox" className="mr-2 rounded text-green-600 focus:ring-green-500" />
                    {item}
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-green-700 mb-3 flex items-center">
                <span className="mr-2">✅</span>Monthly Goals
              </h3>
              <div className="space-y-2">
                {['Soil health improvement', 'Pest prevention', 'Succession planting', 'Yield tracking', 'Garden journal updates'].map((item, index) => (
                  <label key={index} className="flex items-center text-sm text-green-700">
                    <input type="checkbox" className="mr-2 rounded text-green-600 focus:ring-green-500" />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pro Tips */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl shadow-lg p-6 text-white">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="mr-3">💡</span>
            Pro Tips for Success
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Start Small - Don\'t overwhelm yourself in the first season',
              'Keep Records - Document what works for your specific conditions',
              'Be Patient - Plants grow on their own schedule',
              'Stay Consistent - Regular care beats occasional intensive effort',
              'Learn & Adapt - Every garden teaches new lessons'
            ].map((tip, index) => (
              <div key={index} className="flex items-start">
                <span className="text-lg mr-2">🌿</span>
                <p className="text-sm opacity-90">{tip}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-white bg-opacity-20 rounded-lg">
            <p className="text-center italic">
              "The greatest gift of the garden is the restoration of the five senses." - Hanna Rion
            </p>
          </div>
          
          <div className="text-center mt-6">
            <div className="inline-block bg-white text-green-600 px-6 py-3 rounded-full font-bold text-lg">
              🎯 Your 90-day journey from soil to harvest starts now!
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Plan