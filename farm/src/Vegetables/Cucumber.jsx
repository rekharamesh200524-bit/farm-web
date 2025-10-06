import React from 'react'
import { useState } from "react"
import cucumber from "../assets/cucumber.jpg"

function Cucumber() {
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
            🥒 Cucumber Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow fresh, crunchy cucumbers with premium climbing varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={cucumber} 
                alt="cucumber" 
                className="rounded-3xl shadow-2xl border-8 border-white transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-2xl font-bold">₹1,750</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white px-4 py-2 rounded-2xl shadow-lg border-2 border-green-200">
                <span className="text-sm font-bold text-green-600 flex items-center gap-1">
                  <span>🌿</span>
                  Climbing Vines
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-green-100">
              <h2 className="text-3xl font-bold text-green-700 mb-6 flex items-center gap-3">
                <span className="text-4xl">📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-2xl border-l-4 border-green-500 hover:bg-green-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (50g)</h3>
                      <p className="text-sm text-gray-600">Pusa Uday / Arka Sheetal - High yield climbing varieties</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-green-700 bg-white px-3 py-1 rounded-full">₹200</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-amber-50 rounded-2xl border-l-4 border-amber-500 hover:bg-amber-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (10 kg)</h3>
                      <p className="text-sm text-gray-600">Improves soil structure and fertility</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-amber-700 bg-white px-3 py-1 rounded-full">₹80</span>
                </div>

                {/* Trellis Setup */}
                <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-2xl border-l-4 border-emerald-500 hover:bg-emerald-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌿</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Trellis Setup (Bamboo Netting)</h3>
                      <p className="text-sm text-gray-600">Supports climbing cucumber vines</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-emerald-700 bg-white px-3 py-1 rounded-full">₹500</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl border-l-4 border-blue-500 hover:bg-blue-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Irrigation (Drip Lines)</h3>
                      <p className="text-sm text-gray-600">Ensures regular and consistent watering</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-blue-700 bg-white px-3 py-1 rounded-full">₹400</span>
                </div>

                {/* Fertilizers & Sprays */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-2xl border-l-4 border-purple-500 hover:bg-purple-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🧪</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Sprays</h3>
                      <p className="text-sm text-gray-600">Vermicompost, liquid bio-fertilizers, neem oil</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-purple-700 bg-white px-3 py-1 rounded-full">₹300</span>
                </div>

                {/* Tools */}
                <div className="bg-green-50 rounded-2xl p-4 border-l-4 border-green-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Cucumber Gardening Tools</h3>
                    </div>
                    <span className="text-xl font-bold text-green-700 bg-white px-3 py-1 rounded-full">₹600</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
                      <div>
                        <div className="font-semibold">Hand Hoe</div>
                        <div className="text-xs text-gray-600">Loosen soil near plants</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">✂️</span>
                      <div>
                        <div className="font-semibold">Sickle</div>
                        <div className="text-xs text-gray-600">Pruning vines</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🚿</span>
                      <div>
                        <div className="font-semibold">Hand Sprayer</div>
                        <div className="text-xs text-gray-600">Foliar sprays application</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🧤</span>
                      <div>
                        <div className="font-semibold">Gloves</div>
                        <div className="text-xs text-gray-600">Protection from sap and soil</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-emerald-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <label className="text-lg font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-20 px-3 py-2 border-2 border-green-300 rounded-xl text-center font-bold text-green-700 focus:outline-none focus:border-green-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600 mb-2">
                    Total: ₹{(1750 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg' 
                        : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-xl'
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
              <div className="bg-green-100 text-green-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🥒</span>
                <p className="font-semibold">Fresh Varieties</p>
              </div>
              <div className="bg-emerald-100 text-emerald-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🌿</span>
                <p className="font-semibold">Trellis Support</p>
              </div>
              <div className="bg-blue-100 text-blue-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">💧</span>
                <p className="font-semibold">Drip Irrigation</p>
              </div>
              <div className="bg-purple-100 text-purple-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🧪</span>
                <p className="font-semibold">Bio-Fertilizers</p>
              </div>
            </div>

            {/* Cucumber Varieties Info */}
            <div className="bg-white rounded-2xl p-6 border-2 border-green-200">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                <span>🏆</span>
                Premium Cucumber Varieties
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🟢</span>
                    <h4 className="font-bold text-green-800">Pusa Uday</h4>
                  </div>
                  <p className="text-sm text-gray-700">Vigorous climber with dark green, crispy fruits perfect for salads</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">💚</span>
                    <h4 className="font-bold text-emerald-800">Arka Sheetal</h4>
                  </div>
                  <p className="text-sm text-gray-700">Heat-tolerant variety with tender, juicy cucumbers ideal for summer</p>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span>💡</span>
                Cucumber Growing Tips
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌿</span>
                  <span>Install trellis early for vertical growth</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Consistent moisture prevents bitter fruits</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✂️</span>
                  <span>Prune side shoots for better air circulation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌞</span>
                  <span>Full sunlight (6-8 hours) for optimal growth</span>
                </div>
              </div>
            </div>

            {/* Trellis Benefits */}
            <div className="bg-white rounded-2xl p-6 border-2 border-emerald-200">
              <div className="flex items-center gap-4">
                <div className="text-4xl">🌿</div>
                <div>
                  <h4 className="font-bold text-gray-800">Why Trellis for Cucumbers?</h4>
                  <p className="text-sm text-gray-600">Vertical growth saves space, improves air circulation, prevents diseases, and produces straighter, cleaner cucumbers</p>
                </div>
              </div>
            </div>

            {/* Harvest Info */}
            <div className="bg-green-50 rounded-2xl p-6 border-2 border-green-300">
              <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Harvest Timeline
              </h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Days to Germination:</span>
                  <span className="font-semibold">5-7 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Days to Harvest:</span>
                  <span className="font-semibold">50-60 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Harvest Frequency:</span>
                  <span className="font-semibold">Every 2-3 days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cucumber