import React from 'react'
import { useState } from "react"
import garlic from "../assets/garlic.jpg"

function Garlic() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-lime-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-lime-600 bg-clip-text text-transparent mb-4">
            🧄 Garlic Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow premium Yamuna Safed garlic with high yield potential</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={garlic} 
                  alt="garlic" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-500 to-lime-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹1,850</span>
                </div>
              </div>
            </div>

            {/* Garlic Benefits */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100">
              <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center gap-2">
                <span>⭐</span>
                Yamuna Safed Benefits
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-purple-500">⚪</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Large Bulbs</h4>
                    <p className="text-sm text-gray-600">Big, white cloves with high yield</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-lime-500">🛡️</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Disease Resistant</h4>
                    <p className="text-sm text-gray-600">Strong resistance to common diseases</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-purple-600">👃</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Strong Aroma</h4>
                    <p className="text-sm text-gray-600">Rich flavor and medicinal properties</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Benefits */}
            <div className="bg-gradient-to-r from-purple-400 to-lime-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>❤️</span>
                Health Benefits
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>❤️</span>
                  <span>Boosts heart health</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Natural antibiotic properties</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🔥</span>
                  <span>Boosts immune system</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🧠</span>
                  <span>Improves brain function</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-lime-100">
              <h2 className="text-2xl font-bold text-purple-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seed Cloves */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl border-l-4 border-purple-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🧄</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seed Cloves (5 kg)</h3>
                      <p className="text-sm text-gray-600">Yamuna Safed varieties</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-700">₹400</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-lime-50 rounded-xl border-l-4 border-lime-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (10 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-lime-700">₹80</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💦</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Sprinkler Irrigation</h3>
                      <p className="text-sm text-gray-600">Maintains moist soil conditions</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹600</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Neem cake, urea, Trichoderma</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹350</span>
                </div>

                {/* Tools */}
                <div className="bg-lime-50 rounded-xl p-4 border-l-4 border-lime-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Garlic Farming Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-lime-700">₹420</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🪴</span>
                      <span className="font-medium">Hand Trowel</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <span className="font-medium">Khurpi</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🚿</span>
                      <span className="font-medium">Sprayer</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🧤</span>
                      <span className="font-medium">Gloves</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <label className="font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-16 px-2 py-1 border-2 border-purple-300 rounded-lg text-center font-bold text-purple-700 focus:outline-none focus:border-purple-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-xl font-bold text-lime-600 mb-2">
                    Total: ₹{(1850 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-purple-500 to-lime-500 hover:from-purple-600 hover:to-lime-600 text-white shadow-lg'
                    }`}
                  >
                    {val ? (
                      <span className="flex items-center gap-2">
                        ✅ Added to Cart
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        🛒 Add to Cart
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Growth Timeline */}
            <div className="bg-purple-50 rounded-2xl p-5 border-2 border-purple-200">
              <h3 className="text-lg font-bold text-purple-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Planting to Sprouting:</span>
                  <span className="font-semibold">7-10 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Bulb Formation:</span>
                  <span className="font-semibold">90-120 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Duration:</span>
                  <span className="font-semibold">4-5 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Yield per 5kg cloves:</span>
                  <span className="font-semibold">40-50 kg</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-purple-500 to-lime-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Garlic Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Keep soil moist but not waterlogged</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Plant cloves 2-3 inches deep, 6 inches apart</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Use neem cake for natural pest control</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>☀️</span>
                  <span>Full sunlight for best bulb development</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Garlic