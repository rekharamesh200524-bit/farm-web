import React from 'react'

import { useState } from "react"
import mango from "../assets/mango.jpg"

function Mango() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-500 to-orange-600 bg-clip-text text-transparent mb-4">
            🥭 Mango Sapling Kit
          </h1>
          <p className="text-xl text-gray-600">Grow premium mango varieties for raw mango and sweet pulp</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={mango} 
                  alt="mango" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹2,200</span>
                </div>
              </div>
            </div>

            {/* Mango Varieties */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-yellow-100">
              <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
                <span>🏆</span>
                Premium Varieties
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-200">
                  <span className="text-2xl text-green-600">🥭</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Alphonso</h4>
                    <p className="text-sm text-gray-600">King of mangoes, perfect for pulp</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                  <span className="text-2xl text-yellow-600">🌟</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Kesar</h4>
                    <p className="text-sm text-gray-600">Excellent for both raw and ripe</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border border-orange-200">
                  <span className="text-2xl text-orange-600">🍃</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Dasheri</h4>
                    <p className="text-sm text-gray-600">Sweet aroma, great for eating fresh</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Usage Benefits */}
            <div className="bg-gradient-to-r from-green-500 to-yellow-500 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>🍽️</span>
                Dual Purpose Usage
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🟢</span>
                  <span>Raw mango for pickles & chutney</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🟡</span>
                  <span>Ripe mango for pulp & juices</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🟠</span>
                  <span>Perfect for commercial cultivation</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-orange-100">
              <h2 className="text-2xl font-bold text-orange-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Saplings */}
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌳</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Grafted Saplings (2 plants)</h3>
                      <p className="text-sm text-gray-600">Alphonso, Kesar, Dasheri varieties</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-yellow-700">₹500</span>
                </div>

                {/* Manure */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Organic Manure (20 kg)</h3>
                      <p className="text-sm text-gray-600">Long-term soil nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹150</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Basin Irrigation Setup</h3>
                      <p className="text-sm text-gray-600">Suitable for tree cultivation</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹600</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl border-l-4 border-purple-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Neem cake, Trichoderma, Bordeaux mixture</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-700">₹450</span>
                </div>

                {/* Tools */}
                <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Tree Planting Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-orange-700">₹500</span>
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
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-yellow-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <label className="font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-16 px-2 py-1 border-2 border-yellow-300 rounded-lg text-center font-bold text-yellow-700 focus:outline-none focus:border-yellow-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-xl font-bold text-orange-600 mb-2">
                    Total: ₹{(2200 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white shadow-lg'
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

            {/* Growing Timeline */}
            <div className="bg-yellow-50 rounded-2xl p-5 border-2 border-yellow-200">
              <h3 className="text-lg font-bold text-yellow-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>First Flowering:</span>
                  <span className="font-semibold">2-3 years</span>
                </div>
                <div className="flex justify-between">
                  <span>First Harvest:</span>
                  <span className="font-semibold">3-4 years</span>
                </div>
                <div className="flex justify-between">
                  <span>Full Production:</span>
                  <span className="font-semibold">5-6 years</span>
                </div>
                <div className="flex justify-between">
                  <span>Tree Lifespan:</span>
                  <span className="font-semibold">40+ years</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Mango Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌳</span>
                  <span>Plant in 3x3ft pits with proper drainage</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Basin irrigation for deep root watering</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Use Trichoderma for soil-borne diseases</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌞</span>
                  <span>Full sunlight for sweet fruit development</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Mango