import React from 'react'
import { useState } from "react"
import watermelon from "../assets/watermelon.webp"

function Watermelon() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent mb-4">
            🍉 Watermelon Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow sweet, juicy watermelons with premium hybrid varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={watermelon} 
                  alt="watermelon" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-red-500 to-green-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹2,000</span>
                </div>
              </div>
            </div>

            {/* Watermelon Benefits */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-red-100">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                <span>⭐</span>
                Premium Varieties
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-red-500">🍉</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Sugar Baby</h4>
                    <p className="text-sm text-gray-600">Small, sweet fruits perfect for home gardens</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-green-500">🌟</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Arka Jyoti</h4>
                    <p className="text-sm text-gray-600">High yield with excellent sweetness</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-pink-500">💦</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">High Water Content</h4>
                    <p className="text-sm text-gray-600">92% water - perfect summer fruit</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Benefits */}
            <div className="bg-gradient-to-r from-red-400 to-green-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>❤️</span>
                Health Benefits
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Excellent hydration source</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🅰️</span>
                  <span>Rich in Vitamin A & C</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Powerful antioxidants</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🩸</span>
                  <span>Supports heart health</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-green-100">
              <h2 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-red-50 rounded-xl border-l-4 border-red-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (50g hybrid)</h3>
                      <p className="text-sm text-gray-600">Sugar Baby, Arka Jyoti varieties</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-red-700">₹300</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (15 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹120</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Drip Irrigation Kit</h3>
                      <p className="text-sm text-gray-600">Essential for fruit development</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹700</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl border-l-4 border-purple-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">NPK, neem oil, Trichoderma</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-700">₹400</span>
                </div>

                {/* Tools */}
                <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Watermelon Farming Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-green-700">₹480</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
                      <span className="font-medium">Spade</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <span className="font-medium">Hand Hoe</span>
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
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-red-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <label className="font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-16 px-2 py-1 border-2 border-red-300 rounded-lg text-center font-bold text-red-700 focus:outline-none focus:border-red-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-xl font-bold text-green-600 mb-2">
                    Total: ₹{(2000 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-red-500 to-green-500 hover:from-red-600 hover:to-green-600 text-white shadow-lg'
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
            <div className="bg-red-50 rounded-2xl p-5 border-2 border-red-200">
              <h3 className="text-lg font-bold text-red-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Germination:</span>
                  <span className="font-semibold">5-10 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Vine Development:</span>
                  <span className="font-semibold">30-40 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Flowering:</span>
                  <span className="font-semibold">45-55 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Harvest Ready:</span>
                  <span className="font-semibold">80-90 days</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-red-500 to-green-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Watermelon Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Consistent watering crucial for sweet fruits</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>☀️</span>
                  <span>Full sunlight (6-8 hours) essential</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🕳️</span>
                  <span>Make pits for proper vine spreading</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🎯</span>
                  <span>Harvest when tendril near fruit dries</span>
                </div>
              </div>
            </div>

            {/* Harvest Indicators */}
            <div className="bg-white rounded-2xl p-5 border-2 border-green-200">
              <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span>🎯</span>
                Harvest Signs
              </h4>
              <div className="space-y-1 text-xs text-gray-600">
                <div>• Yellow spot where fruit touches ground</div>
                <div>• Dried tendril near fruit stem</div>
                <div>• Dull hollow sound when tapped</div>
                <div>• Hard rind that resists thumb pressure</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Watermelon