import React from 'react'
import { useState } from "react"
import brinjal from "../assets/brinjal.webp"

function Brinjal() {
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
            🍆 Brinjal Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow beautiful purple brinjals with premium Pusa and Arka varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={brinjal} 
                alt="brinjal" 
                className="rounded-3xl shadow-2xl border-8 border-white transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-2xl font-bold">₹1,780</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white px-4 py-2 rounded-2xl shadow-lg border-2 border-purple-200">
                <span className="text-sm font-bold text-purple-600 flex items-center gap-1">
                  <span>👑</span>
                  Premium Varieties
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-purple-100">
              <h2 className="text-3xl font-bold text-purple-700 mb-6 flex items-center gap-3">
                <span className="text-4xl">📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-2xl border-l-4 border-purple-500 hover:bg-purple-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (10g hybrid)</h3>
                      <p className="text-sm text-gray-600">Pusa Purple Long / Arka Navneet - Elite varieties</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-purple-700 bg-white px-3 py-1 rounded-full">₹150</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-amber-50 rounded-2xl border-l-4 border-amber-500 hover:bg-amber-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Compost (10 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition for healthy plants</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-amber-700 bg-white px-3 py-1 rounded-full">₹80</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl border-l-4 border-blue-500 hover:bg-blue-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Drip/Basin Irrigation</h3>
                      <p className="text-sm text-gray-600">Efficient water management system</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-blue-700 bg-white px-3 py-1 rounded-full">₹600</span>
                </div>

                {/* Fertilizers & Pest Control */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-2xl border-l-4 border-green-500 hover:bg-green-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Neem oil, NPK sprays for healthy growth</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-green-700 bg-white px-3 py-1 rounded-full">₹350</span>
                </div>

                {/* Tools */}
                <div className="bg-indigo-50 rounded-2xl p-4 border-l-4 border-indigo-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Brinjal Gardening Tools</h3>
                    </div>
                    <span className="text-xl font-bold text-indigo-700 bg-white px-3 py-1 rounded-full">₹600</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
                      <div>
                        <div className="font-semibold">Hoe</div>
                        <div className="text-xs text-gray-600">Soil preparation & basin making</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🚿</span>
                      <div>
                        <div className="font-semibold">Hand Sprayer</div>
                        <div className="text-xs text-gray-600">Pest & disease control</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🎋</span>
                      <div>
                        <div className="font-semibold">Bamboo Sticks</div>
                        <div className="text-xs text-gray-600">Plant support system</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🧤</span>
                      <div>
                        <div className="font-semibold">Gloves</div>
                        <div className="text-xs text-gray-600">Pruning & plant handling</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-indigo-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <label className="text-lg font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-20 px-3 py-2 border-2 border-purple-300 rounded-xl text-center font-bold text-purple-700 focus:outline-none focus:border-purple-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-2">
                    Total: ₹{(1780 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg' 
                        : 'bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-xl'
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

            {/* Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-purple-100 text-purple-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🍆</span>
                <p className="font-semibold">Premium Seeds</p>
              </div>
              <div className="bg-indigo-100 text-indigo-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">💧</span>
                <p className="font-semibold">Smart Irrigation</p>
              </div>
              <div className="bg-green-100 text-green-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛡️</span>
                <p className="font-semibold">Pest Control</p>
              </div>
              <div className="bg-blue-100 text-blue-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🎋</span>
                <p className="font-semibold">Plant Support</p>
              </div>
            </div>

            {/* Brinjal Varieties Info */}
            <div className="bg-white rounded-2xl p-6 border-2 border-purple-200">
              <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center gap-2">
                <span>👑</span>
                Premium Brinjal Varieties
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">💜</span>
                    <h4 className="font-bold text-purple-800">Pusa Purple Long</h4>
                  </div>
                  <p className="text-sm text-gray-700">Long, slender purple brinjals with excellent taste and texture</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🔷</span>
                    <h4 className="font-bold text-indigo-800">Arka Navneet</h4>
                  </div>
                  <p className="text-sm text-gray-700">Round, glossy brinjals with high yield and disease resistance</p>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span>💡</span>
                Brinjal Growing Tips
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Use bamboo sticks for plant support as they grow</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Basin irrigation helps in efficient water use</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✂️</span>
                  <span>Regular pruning encourages more fruit production</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Neem oil sprays prevent shoot and fruit borer</span>
                </div>
              </div>
            </div>

            {/* Support System Info */}
            <div className="bg-white rounded-2xl p-6 border-2 border-indigo-200">
              <div className="flex items-center gap-4">
                <div className="text-4xl">🎋</div>
                <div>
                  <h4 className="font-bold text-gray-800">Bamboo Support System</h4>
                  <p className="text-sm text-gray-600">Essential for brinjal plants to prevent breaking under fruit weight and ensure straight, beautiful brinjals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Brinjal