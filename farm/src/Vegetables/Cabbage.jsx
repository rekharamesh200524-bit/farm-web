import React from 'react'
import { useState } from "react"
import cabbage from "../assets/cabbage.jpg"

function Cabbage() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            🥬 Cabbage Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow crisp, compact cabbage heads with premium varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={cabbage} 
                  alt="cabbage" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹1,700</span>
                </div>
              </div>
            </div>

            {/* Cabbage Varieties */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                <span>🏆</span>
                Premium Varieties
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-200">
                  <span className="text-2xl text-green-600">🥬</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Golden Acre</h4>
                    <p className="text-sm text-gray-600">Compact heads, early maturing</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                  <span className="text-2xl text-emerald-500">🌟</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Pride of India</h4>
                    <p className="text-sm text-gray-600">Large heads, high yield</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-lime-50 rounded-xl border border-lime-200">
                  <span className="text-2xl text-lime-600">🌱</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Cool Season</h4>
                    <p className="text-sm text-gray-600">Thrives in moderate temperatures</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Benefits */}
            <div className="bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>❤️</span>
                Health Benefits
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Rich in Vitamin K & C</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌿</span>
                  <span>High in fiber for digestion</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💪</span>
                  <span>Powerful antioxidants</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🔥</span>
                  <span>Anti-inflammatory properties</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-emerald-100">
              <h2 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (50g hybrid)</h3>
                      <p className="text-sm text-gray-600">Golden Acre, Pride of India</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹200</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-xl border-l-4 border-emerald-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (10 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-emerald-700">₹80</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💦</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Sprinkler Irrigation System</h3>
                      <p className="text-sm text-gray-600">Even moisture distribution</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹600</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Neem cake, bio-control sprays</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-yellow-700">₹320</span>
                </div>

                {/* Tools */}
                <div className="bg-emerald-50 rounded-xl p-4 border-l-4 border-emerald-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Cabbage Farming Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-emerald-700">₹500</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <span className="font-medium">Hand Hoe</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🪴</span>
                      <span className="font-medium">Hand Trowel</span>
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
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <label className="font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-16 px-2 py-1 border-2 border-green-300 rounded-lg text-center font-bold text-green-700 focus:outline-none focus:border-green-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-xl font-bold text-emerald-600 mb-2">
                    Total: ₹{(1700 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg'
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
            <div className="bg-green-50 rounded-2xl p-5 border-2 border-green-200">
              <h3 className="text-lg font-bold text-green-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Nursery Stage:</span>
                  <span className="font-semibold">25-30 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Head Formation:</span>
                  <span className="font-semibold">60-70 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Duration:</span>
                  <span className="font-semibold">85-100 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Season:</span>
                  <span className="font-semibold">Cool Season</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Cabbage Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>💦</span>
                  <span>Even moisture prevents head splitting</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Transplant at 4-6 leaf stage for best results</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Neem cake controls soil-borne diseases</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌡️</span>
                  <span>Moderate temperatures for compact heads</span>
                </div>
              </div>
            </div>

            {/* Harvest Tips */}
            <div className="bg-white rounded-2xl p-5 border-2 border-emerald-200">
              <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
                <span>🎯</span>
                Harvest Indicators
              </h4>
              <div className="space-y-1 text-xs text-gray-600">
                <div>• Firm, solid heads when pressed</div>
                <div>• Heads reach expected size for variety</div>
                <div>• Outer leaves may start to yellow slightly</div>
                <div>• Harvest before heads crack or split</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cabbage