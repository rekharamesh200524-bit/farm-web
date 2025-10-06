import React from 'react'
import { useState } from "react"
import bitter from "../assets/bitter.jpg"

function Bitter() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-lime-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-lime-600 bg-clip-text text-transparent mb-4">
            🥒 Bitter Gourd Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow healthy bitter gourds with premium climbing varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={bitter} 
                  alt="bitter gourd" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-lime-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹1,900</span>
                </div>
              </div>
            </div>

            {/* Bitter Gourd Benefits */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                <span>⭐</span>
                Premium Varieties
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-green-500">🥒</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Pusa Hybrid-1</h4>
                    <p className="text-sm text-gray-600">High yield with uniform fruits</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-lime-500">🌟</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Arka Harit</h4>
                    <p className="text-sm text-gray-600">Dark green, less bitter variety</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-green-600">🌿</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Climbing Vine</h4>
                    <p className="text-sm text-gray-600">Vertical growth saves space</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Benefits */}
            <div className="bg-gradient-to-r from-green-400 to-lime-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>❤️</span>
                Health Benefits
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🩸</span>
                  <span>Lowers blood sugar levels</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🔥</span>
                  <span>Boosts metabolism</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Rich in antioxidants</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💊</span>
                  <span>Natural blood purifier</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-lime-100">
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
                      <p className="text-sm text-gray-600">Pusa Hybrid-1, Arka Harit</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹250</span>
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

                {/* Trellis */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌿</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Trellis Net Setup</h3>
                      <p className="text-sm text-gray-600">Supports climbing vines</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹500</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-teal-50 rounded-xl border-l-4 border-teal-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Drip Irrigation</h3>
                      <p className="text-sm text-gray-600">Water-efficient system</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-teal-700">₹500</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl border-l-4 border-purple-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Neem oil, organic sprays</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-700">₹350</span>
                </div>

                {/* Tools */}
                <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Bitter Gourd Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-green-700">₹520</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
                      <span className="font-medium">Hoe</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🚿</span>
                      <span className="font-medium">Sprayer</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">✂️</span>
                      <span className="font-medium">Sickle</span>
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
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-lime-100">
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
                  <div className="text-xl font-bold text-lime-600 mb-2">
                    Total: ₹{(1900 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-green-500 to-lime-500 hover:from-green-600 hover:to-lime-600 text-white shadow-lg'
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
            <div className="bg-lime-50 rounded-2xl p-5 border-2 border-lime-200">
              <h3 className="text-lg font-bold text-green-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Germination:</span>
                  <span className="font-semibold">5-7 days</span>
                </div>
                <div className="flex justify-between">
                  <span>First Flowering:</span>
                  <span className="font-semibold">35-40 days</span>
                </div>
                <div className="flex justify-between">
                  <span>First Harvest:</span>
                  <span className="font-semibold">55-60 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Harvest Duration:</span>
                  <span className="font-semibold">2-3 months</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-green-500 to-lime-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Bitter Gourd Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌿</span>
                  <span>Install trellis early for vertical growth</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Drip irrigation prevents fungal diseases</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✂️</span>
                  <span>Prune excess vines for better yield</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🧤</span>
                  <span>Wear gloves to avoid skin irritation from sap</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Bitter