import React from 'react'
import { useState } from "react"
import banana from "../assets/banana.jpg"

function Banana() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-500 to-yellow-500 bg-clip-text text-transparent mb-4">
            🍌 Banana Plantation Kit
          </h1>
          <p className="text-xl text-gray-600">Grow high-yield G-9 bananas with tissue culture technology</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={banana} 
                  alt="banana" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-yellow-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹2,500</span>
                </div>
              </div>
            </div>

            {/* Banana Benefits */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                <span>⭐</span>
                G-9 Variety Benefits
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-green-500">🧬</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Tissue Culture</h4>
                    <p className="text-sm text-gray-600">Disease-free, uniform plants</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-yellow-500">📈</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">High Yield</h4>
                    <p className="text-sm text-gray-600">25-30 kg per plant potential</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-green-600">🛡️</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Disease Resistant</h4>
                    <p className="text-sm text-gray-600">Resistant to Panama disease</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Banana Stages */}
            <div className="bg-gradient-to-r from-green-400 to-yellow-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>🎨</span>
                Banana Color Stages
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  <span>Green - Perfect for cooking</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-yellow-300 rounded-full"></span>
                  <span>Yellow - Ideal for eating</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                  <span>Golden - Sweetest flavor</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-yellow-100">
              <h2 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Plants */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Tissue Culture Plants (5)</h3>
                      <p className="text-sm text-gray-600">G-9 high-yield variety</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹800</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (20 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-yellow-700">₹150</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Drip Irrigation Setup</h3>
                      <p className="text-sm text-gray-600">Regular watering system</p>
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
                      <p className="text-sm text-gray-600">Vermicompost, Trichoderma, insect traps</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-700">₹450</span>
                </div>

                {/* Tools */}
                <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Banana Farming Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-green-700">₹400</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
                      <span className="font-medium">Spade</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🚿</span>
                      <span className="font-medium">Sprayer</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⚔️</span>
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
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-yellow-100">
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
                  <div className="text-xl font-bold text-yellow-600 mb-2">
                    Total: ₹{(2500 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white shadow-lg'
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
            <div className="bg-yellow-50 rounded-2xl p-5 border-2 border-yellow-200">
              <h3 className="text-lg font-bold text-green-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Planting to Shooting:</span>
                  <span className="font-semibold">6-8 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Shooting to Harvest:</span>
                  <span className="font-semibold">3-4 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Duration:</span>
                  <span className="font-semibold">9-12 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Yield per Plant:</span>
                  <span className="font-semibold">25-30 kg</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-green-500 to-yellow-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Banana Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Regular watering crucial for banana growth</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✂️</span>
                  <span>Remove excess suckers for better yield</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Use Trichoderma for soil health</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Tissue culture ensures disease-free start</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banana