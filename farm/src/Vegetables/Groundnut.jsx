import React from 'react'
import { useState } from "react"
import groundnut from "../assets/groundnut.jpg"

function Groundnut() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-brown-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-600 to-brown-600 bg-clip-text text-transparent mb-4">
            🥜 Groundnut Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow protein-rich groundnuts with high-yield varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={groundnut} 
                  alt="groundnut" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-amber-500 to-brown-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹1,600</span>
                </div>
              </div>
            </div>

            {/* Groundnut Varieties */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-amber-100">
              <h3 className="text-xl font-bold text-amber-800 mb-4 flex items-center gap-2">
                <span>🏆</span>
                Premium Varieties
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <span className="text-2xl text-amber-600">🥜</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">TMV-2</h4>
                    <p className="text-sm text-gray-600">High oil content, drought tolerant</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-brown-50 rounded-xl border border-brown-200">
                  <span className="text-2xl text-brown-500">🌟</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">JL-24</h4>
                    <p className="text-sm text-gray-600">Early maturing, high yield</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                  <span className="text-2xl text-yellow-500">🌱</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Underground Pods</h4>
                    <p className="text-sm text-gray-600">Unique below-ground fruiting</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Benefits */}
            <div className="bg-gradient-to-r from-amber-400 to-brown-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>❤️</span>
                Nutritional Benefits
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>💪</span>
                  <span>Rich in protein & healthy fats</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>High in Vitamin E & antioxidants</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>❤️</span>
                  <span>Supports heart health</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌿</span>
                  <span>Excellent plant-based protein source</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-brown-100">
              <h2 className="text-2xl font-bold text-amber-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-amber-50 rounded-xl border-l-4 border-amber-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (5 kg)</h3>
                      <p className="text-sm text-gray-600">TMV-2, JL-24 varieties</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-amber-700">₹400</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-brown-50 rounded-xl border-l-4 border-brown-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (15 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-brown-700">₹120</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🚰</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Furrow Irrigation Pipes</h3>
                      <p className="text-sm text-gray-600">Simple efficient watering</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹500</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Gypsum, Rhizobium, neem spray</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹300</span>
                </div>

                {/* Tools */}
                <div className="bg-brown-50 rounded-xl p-4 border-l-4 border-brown-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Groundnut Farming Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-brown-700">₹280</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <span className="font-medium">Khurpi</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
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
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-amber-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <label className="font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-16 px-2 py-1 border-2 border-amber-300 rounded-lg text-center font-bold text-amber-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-xl font-bold text-brown-600 mb-2">
                    Total: ₹{(1600 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-amber-500 to-brown-500 hover:from-amber-600 hover:to-brown-600 text-white shadow-lg'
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
            <div className="bg-amber-50 rounded-2xl p-5 border-2 border-amber-200">
              <h3 className="text-lg font-bold text-amber-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Germination:</span>
                  <span className="font-semibold">5-10 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Flowering:</span>
                  <span className="font-semibold">25-35 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Peg Formation:</span>
                  <span className="font-semibold">40-50 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Harvest Ready:</span>
                  <span className="font-semibold">90-120 days</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-amber-500 to-brown-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Groundnut Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Rhizobium culture boosts nitrogen fixation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>⛰️</span>
                  <span>Earthing-up essential for pod development</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Furrow irrigation prevents waterlogging</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Gypsum improves pod filling & quality</span>
                </div>
              </div>
            </div>

            {/* Unique Features */}
            <div className="bg-white rounded-2xl p-5 border-2 border-brown-200">
              <h4 className="font-bold text-brown-800 mb-2 flex items-center gap-2">
                <span>🌱</span>
                Unique Groundnut Features
              </h4>
              <div className="space-y-1 text-xs text-gray-600">
                <div>• Self-pollinating legume crop</div>
                <div>• Pegs penetrate soil to form pods underground</div>
                <div>• Natural nitrogen fixer for soil health</div>
                <div>• Drought tolerant once established</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Groundnut