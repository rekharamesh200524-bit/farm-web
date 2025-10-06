import React from 'react'

import { useState } from "react"
import grape from "../assets/grape.jpg"

function Grape() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            🍇 Grapes Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow premium wine and table grapes with classic varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={grape} 
                  alt="grapes" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹2,800</span>
                </div>
              </div>
            </div>

            {/* Grape Varieties */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100">
              <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center gap-2">
                <span>🏆</span>
                Premium Varieties
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border border-purple-200">
                  <span className="text-2xl text-purple-500">🟢</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Thompson Seedless</h4>
                    <p className="text-sm text-gray-600">Sweet green grapes, versatile use</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-indigo-50 rounded-xl border border-indigo-200">
                  <span className="text-2xl text-indigo-500">🔵</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Bangalore Blue</h4>
                    <p className="text-sm text-gray-600">Juicy purple grapes, wine making</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-200">
                  <span className="text-2xl text-green-500">🌿</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Vine Training</h4>
                    <p className="text-sm text-gray-600">Trellis system for optimal growth</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Benefits */}
            <div className="bg-gradient-to-r from-purple-400 to-indigo-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>❤️</span>
                Health Benefits
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Rich in antioxidants & resveratrol</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>❤️</span>
                  <span>Promotes heart health</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🧠</span>
                  <span>Supports brain function</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌿</span>
                  <span>Anti-inflammatory properties</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-indigo-100">
              <h2 className="text-2xl font-bold text-purple-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Saplings */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl border-l-4 border-purple-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌿</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Saplings (2 plants)</h3>
                      <p className="text-sm text-gray-600">Thompson Seedless, Bangalore Blue</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-700">₹800</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-xl border-l-4 border-indigo-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (20 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-indigo-700">₹150</span>
                </div>

                {/* Trellis System */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌿</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Trellis System</h3>
                      <p className="text-sm text-gray-600">Wooden/iron wire vine support</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹1,000</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Potash, neem oil, Bordeaux mixture</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹500</span>
                </div>

                {/* Tools */}
                <div className="bg-indigo-50 rounded-xl p-4 border-l-4 border-indigo-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Vineyard Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-indigo-700">₹350</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">✂️</span>
                      <span className="font-medium">Pruning Shears</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
                      <span className="font-medium">Spade</span>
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
                  <div className="text-xl font-bold text-indigo-600 mb-2">
                    Total: ₹{(2800 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white shadow-lg'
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
                  <span>First Fruit:</span>
                  <span className="font-semibold">2-3 years</span>
                </div>
                <div className="flex justify-between">
                  <span>Full Production:</span>
                  <span className="font-semibold">4-5 years</span>
                </div>
                <div className="flex justify-between">
                  <span>Vine Lifespan:</span>
                  <span className="font-semibold">30+ years</span>
                </div>
                <div className="flex justify-between">
                  <span>Pruning Season:</span>
                  <span className="font-semibold">Winter</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Grape Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>✂️</span>
                  <span>Regular pruning essential for fruit quality</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌿</span>
                  <span>Trellis system supports heavy fruit clusters</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Bordeaux mixture prevents fungal diseases</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>☀️</span>
                  <span>Full sunlight for sweet grape development</span>
                </div>
              </div>
            </div>

            {/* Vine Training */}
            <div className="bg-white rounded-2xl p-5 border-2 border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-2 flex items-center gap-2">
                <span>🌿</span>
                Vine Training System
              </h4>
              <div className="space-y-1 text-xs text-gray-600">
                <div>• Trellis supports 15-20 kg fruit per vine</div>
                <div>• Proper spacing allows air circulation</div>
                <div>• Training shapes vine for maximum yield</div>
                <div>• Prevents diseases by keeping fruit off ground</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Grape