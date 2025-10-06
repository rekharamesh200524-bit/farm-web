import React from 'react'
function Equip() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mb-6 shadow-lg">
            <span className="text-3xl">🛠️</span>
          </div>
          <h1 className="text-4xl font-bold text-blue-800 mb-4">
            Essential Farming Equipment Guide
          </h1>
          <p className="text-xl text-blue-700 max-w-2xl mx-auto">
            Everything you need to start your farming journey - from basic hand tools to smart equipment choices
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column */}
          <div className="space-y-8">
            
            {/* 1. Hand Tools */}
            <section className="bg-white rounded-2xl shadow-xl border border-blue-200 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">🌿</span>
                  Hand Tools - The Foundation
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { icon: "🪴", name: "Hand Trowel", purpose: "Digging small holes, transplanting seedlings", tip: "Choose stainless steel for durability" },
                    { icon: "🍴", name: "Garden Fork", purpose: "Loosening soil, turning compost", tip: "4-prong fork works best for beginners" },
                    { icon: "🦀", name: "Hand Cultivator", purpose: "Weeding, aerating soil surface", tip: "3-claw design is most versatile" },
                    { icon: "✂️", name: "Pruning Shears", purpose: "Cutting stems, harvesting, pruning", tip: "Bypass type for clean cuts" },
                    { icon: "🌱", name: "Weeding Tool", purpose: "Removing weeds with roots", tip: "Long handle saves back strain" }
                  ].map((tool, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-blue-300">
                        <span className="text-2xl">{tool.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-blue-800 text-lg">{tool.name}</h3>
                        <p className="text-blue-700 text-sm mt-1">{tool.purpose}</p>
                        <p className="text-cyan-700 text-xs mt-2 bg-cyan-50 rounded px-2 py-1 inline-block">💡 {tool.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 2. Digging & Soil Preparation */}
            <section className="bg-white rounded-2xl shadow-xl border border-amber-200 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">🏗️</span>
                  Digging & Soil Preparation
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { icon: "🚜", name: "Spade", purpose: "Digging, edging, moving soil", tip: "Square-shaped blade for cutting" },
                    { icon: "⛏️", name: "Shovel", purpose: "Moving materials, digging", tip: "Rounded blade for scooping" },
                    { icon: "🔧", name: "Garden Rake", purpose: "Leveling soil, removing debris", tip: "Metal tines for soil work" },
                    { icon: "🪓", name: "Pickaxe/Mattock", purpose: "Breaking hard soil, rocks", tip: "Essential for new land preparation" }
                  ].map((tool, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl border border-amber-200 hover:bg-amber-100 transition-colors">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-amber-300">
                        <span className="text-2xl">{tool.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-amber-800 text-lg">{tool.name}</h3>
                        <p className="text-amber-700 text-sm mt-1">{tool.purpose}</p>
                        <p className="text-orange-700 text-xs mt-2 bg-orange-50 rounded px-2 py-1 inline-block">💡 {tool.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. Watering Equipment */}
            <section className="bg-white rounded-2xl shadow-xl border border-cyan-200 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">💧</span>
                  Watering Equipment
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { icon: "🚰", name: "Watering Can", purpose: "Gentle watering for plants", tip: "Plastic is lighter, metal lasts longer" },
                    { icon: "🎯", name: "Garden Hose", purpose: "Watering large areas efficiently", tip: "UV-resistant hose lasts longer" },
                    { icon: "💦", name: "Sprinkler", purpose: "Automatic watering for lawns", tip: "Adjustable coverage patterns" },
                    { icon: "🔄", name: "Water Pump", purpose: "Drawing water from wells/ponds", tip: "Solar pumps save electricity costs" }
                  ].map((tool, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-cyan-50 rounded-xl border border-cyan-200 hover:bg-cyan-100 transition-colors">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-cyan-300">
                        <span className="text-2xl">{tool.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-cyan-800 text-lg">{tool.name}</h3>
                        <p className="text-cyan-700 text-sm mt-1">{tool.purpose}</p>
                        <p className="text-blue-700 text-xs mt-2 bg-blue-50 rounded px-2 py-1 inline-block">💡 {tool.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            
            {/* 4. Planting & Seeding Tools */}
            <section className="bg-white rounded-2xl shadow-xl border border-green-200 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">🌱</span>
                  Planting & Seeding Tools
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { icon: "📏", name: "Garden Dibber", purpose: "Making holes for seeds/seedlings", tip: "Mark depth measurements on handle" },
                    { icon: "🌰", name: "Seed Spreader", purpose: "Even distribution of small seeds", tip: "Adjustable settings for different seeds" },
                    { icon: "🛏️", name: "Garden Hoe", purpose: "Creating planting rows, weeding", tip: "Sharp edge cuts weeds easily" },
                    { icon: "📐", name: "Measuring Tools", purpose: "Spacing plants, straight rows", tip: "Essential for organized planting" }
                  ].map((tool, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-green-50 rounded-xl border border-green-200 hover:bg-green-100 transition-colors">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-green-300">
                        <span className="text-2xl">{tool.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-green-800 text-lg">{tool.name}</h3>
                        <p className="text-green-700 text-sm mt-1">{tool.purpose}</p>
                        <p className="text-emerald-700 text-xs mt-2 bg-emerald-50 rounded px-2 py-1 inline-block">💡 {tool.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. Harvesting Tools */}
            <section className="bg-white rounded-2xl shadow-xl border border-yellow-200 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
              <div className="bg-gradient-to-r from-yellow-500 to-amber-500 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">📦</span>
                  Harvesting Tools
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { icon: "✂️", name: "Harvesting Knife", purpose: "Cutting vegetables, fruits", tip: "Keep sharp for clean cuts" },
                    { icon: "🪣", name: "Harvest Baskets", purpose: "Collecting and carrying produce", tip: "Multiple small baskets better than one large" },
                    { icon: "🧤", name: "Harvesting Gloves", purpose: "Protect hands during harvest", tip: "Waterproof for wet conditions" }
                  ].map((tool, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200 hover:bg-yellow-100 transition-colors">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-yellow-300">
                        <span className="text-2xl">{tool.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-yellow-800 text-lg">{tool.name}</h3>
                        <p className="text-yellow-700 text-sm mt-1">{tool.purpose}</p>
                        <p className="text-amber-700 text-xs mt-2 bg-amber-50 rounded px-2 py-1 inline-block">💡 {tool.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. Protection & Safety Gear */}
            <section className="bg-white rounded-2xl shadow-xl border border-red-200 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
              <div className="bg-gradient-to-r from-red-500 to-pink-500 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">🛡️</span>
                  Protection & Safety Gear
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { icon: "👷", name: "Sun Protection", purpose: "Hat, sunscreen, long sleeves", tip: "Essential for long working hours" },
                    { icon: "🥾", name: "Footwear", purpose: "Rubber boots, sturdy shoes", tip: "Different footwear for different conditions" },
                    { icon: "🧤", name: "Work Gloves", purpose: "Hand protection from cuts", tip: "Keep multiple pairs for different tasks" },
                    { icon: "👓", name: "Safety Glasses", purpose: "Eye protection from debris", tip: "Essential for pruning and power tools" }
                  ].map((tool, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-red-50 rounded-xl border border-red-200 hover:bg-red-100 transition-colors">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-red-300">
                        <span className="text-2xl">{tool.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-red-800 text-lg">{tool.name}</h3>
                        <p className="text-red-700 text-sm mt-1">{tool.purpose}</p>
                        <p className="text-pink-700 text-xs mt-2 bg-pink-50 rounded px-2 py-1 inline-block">💡 {tool.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. Storage & Maintenance */}
            <section className="bg-white rounded-2xl shadow-xl border border-purple-200 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
              <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">🏠</span>
                  Storage & Maintenance
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { icon: "📦", name: "Tool Storage", purpose: "Tool rack, shed organization", tip: "Keep organized for easy access" },
                    { icon: "🔧", name: "Maintenance Kit", purpose: "Oil, sharpening stone, brushes", tip: "Regular maintenance extends tool life" },
                    { icon: "🧹", name: "Cleaning Supplies", purpose: "Wire brush, rags, lubricant", tip: "Clean after each use prevents rust" }
                  ].map((tool, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-purple-50 rounded-xl border border-purple-200 hover:bg-purple-100 transition-colors">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-purple-300">
                        <span className="text-2xl">{tool.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-purple-800 text-lg">{tool.name}</h3>
                        <p className="text-purple-700 text-sm mt-1">{tool.purpose}</p>
                        <p className="text-indigo-700 text-xs mt-2 bg-indigo-50 rounded px-2 py-1 inline-block">💡 {tool.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Priority Guide */}
        <div className="mt-12 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl p-8 text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 text-center">🎯 Equipment Priority Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                phase: "Phase 1: Start",
                color: "from-green-500 to-emerald-500",
                tools: ["Hand trowel", "Garden fork", "Pruning shears", "Watering can", "Work gloves"]
              },
              {
                phase: "Phase 2: Expand", 
                color: "from-blue-500 to-cyan-500",
                tools: ["Spade", "Garden rake", "Garden hose", "Harvest baskets", "Safety glasses"]
              },
              {
                phase: "Phase 3: Complete",
                color: "from-purple-500 to-indigo-500",
                tools: ["Water pump", "Seed spreader", "Specialized hoes", "Tool storage", "Irrigation setup"]
              }
            ].map((phase, index) => (
              <div key={index} className={`bg-gradient-to-br ${phase.color} rounded-xl p-6 text-white shadow-lg`}>
                <h3 className="text-xl font-bold mb-4 text-center">{phase.phase}</h3>
                <ul className="space-y-2">
                  {phase.tools.map((tool, toolIndex) => (
                    <li key={toolIndex} className="flex items-center space-x-2">
                      <span className="text-lg">✅</span>
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Equip