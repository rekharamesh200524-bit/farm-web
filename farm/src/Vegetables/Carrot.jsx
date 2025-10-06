import React from 'react'

import { useState } from "react"
import carrot from "../assets/carrot.webp"

function Carrot() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-4">
            🥕 Carrot Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow sweet, crunchy carrots with premium root varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={carrot} 
                alt="carrot" 
                className="rounded-3xl shadow-2xl border-8 border-white transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-2xl font-bold">₹1,600</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white px-4 py-2 rounded-2xl shadow-lg border-2 border-orange-200">
                <span className="text-sm font-bold text-orange-600 flex items-center gap-1">
                  <span>🌱</span>
                  Root Vegetables
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-orange-100">
              <h2 className="text-3xl font-bold text-orange-700 mb-6 flex items-center gap-3">
                <span className="text-4xl">📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-orange-50 rounded-2xl border-l-4 border-orange-500 hover:bg-orange-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (100g)</h3>
                      <p className="text-sm text-gray-600">Pusa Rudhira, Nantes - Sweet root varieties</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-orange-700 bg-white px-3 py-1 rounded-full">₹250</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-amber-50 rounded-2xl border-l-4 border-amber-500 hover:bg-amber-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (10 kg)</h3>
                      <p className="text-sm text-gray-600">Adds organic matter for root development</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-amber-700 bg-white px-3 py-1 rounded-full">₹80</span>
                </div>

                {/* Sprinkler Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl border-l-4 border-blue-500 hover:bg-blue-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💦</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Sprinkler Irrigation</h3>
                      <p className="text-sm text-gray-600">Maintains moisture in sandy soil</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-blue-700 bg-white px-3 py-1 rounded-full">₹500</span>
                </div>

                {/* Fertilizers & Pest Control */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-2xl border-l-4 border-green-500 hover:bg-green-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🧪</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Organic manures, boron, neem spray</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-green-700 bg-white px-3 py-1 rounded-full">₹300</span>
                </div>

                {/* Tools */}
                <div className="bg-amber-50 rounded-2xl p-4 border-l-4 border-amber-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Carrot Gardening Tools</h3>
                    </div>
                    <span className="text-xl font-bold text-amber-700 bg-white px-3 py-1 rounded-full">₹470</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🪴</span>
                      <div>
                        <div className="font-semibold">Hand Trowel</div>
                        <div className="text-xs text-gray-600">For precise seed sowing</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <div>
                        <div className="font-semibold">Khurpi</div>
                        <div className="text-xs text-gray-600">Weeding between rows</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🍴</span>
                      <div>
                        <div className="font-semibold">Hand Fork</div>
                        <div className="text-xs text-gray-600">Loosen soil during growth</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🧤</span>
                      <div>
                        <div className="font-semibold">Gloves</div>
                        <div className="text-xs text-gray-600">Harvesting and handling</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-amber-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <label className="text-lg font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-20 px-3 py-2 border-2 border-orange-300 rounded-xl text-center font-bold text-orange-700 focus:outline-none focus:border-orange-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-2">
                    Total: ₹{(1600 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg' 
                        : 'bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-xl'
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
              <div className="bg-orange-100 text-orange-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🥕</span>
                <p className="font-semibold">Sweet Varieties</p>
              </div>
              <div className="bg-amber-100 text-amber-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">💦</span>
                <p className="font-semibold">Sprinkler System</p>
              </div>
              <div className="bg-green-100 text-green-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛡️</span>
                <p className="font-semibold">Boron Nutrition</p>
              </div>
              <div className="bg-blue-100 text-blue-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛠️</span>
                <p className="font-semibold">Root Tools</p>
              </div>
            </div>

            {/* Carrot Varieties Info */}
            <div className="bg-white rounded-2xl p-6 border-2 border-orange-200">
              <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                <span>🏆</span>
                Premium Carrot Varieties
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🔴</span>
                    <h4 className="font-bold text-orange-800">Pusa Rudhira</h4>
                  </div>
                  <p className="text-sm text-gray-700">Deep red-orange carrots with high beta-carotene content and sweet flavor</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🟠</span>
                    <h4 className="font-bold text-amber-800">Nantes</h4>
                  </div>
                  <p className="text-sm text-gray-700">Cylindrical, sweet carrots with crisp texture and minimal core</p>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span>💡</span>
                Carrot Growing Tips
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Sow seeds directly in well-loosened soil</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Keep soil consistently moist for straight roots</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>⚡</span>
                  <span>Boron prevents cracking and forking</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🪴</span>
                  <span>Thin seedlings to prevent overcrowding</span>
                </div>
              </div>
            </div>

            {/* Soil Requirements */}
            <div className="bg-white rounded-2xl p-6 border-2 border-amber-200">
              <div className="flex items-center gap-4">
                <div className="text-4xl">🏜️</div>
                <div>
                  <h4 className="font-bold text-gray-800">Sandy Soil Advantage</h4>
                  <p className="text-sm text-gray-600">Carrots thrive in sandy, well-drained soil which allows roots to grow straight and long without obstruction</p>
                </div>
              </div>
            </div>

            {/* Harvest Info */}
            <div className="bg-orange-50 rounded-2xl p-6 border-2 border-orange-300">
              <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Harvest Timeline
              </h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Days to Germination:</span>
                  <span className="font-semibold">10-14 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Days to Harvest:</span>
                  <span className="font-semibold">70-80 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Root Depth:</span>
                  <span className="font-semibold">15-20 cm</span>
                </div>
                <div className="flex justify-between">
                  <span>Soil Type:</span>
                  <span className="font-semibold">Sandy loam</span>
                </div>
              </div>
            </div>

            {/* Nutritional Benefits */}
            <div className="bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>👁️</span>
                Rich in Beta-Carotene
              </h4>
              <p className="text-sm">
                Carrots are packed with Vitamin A precursors that support vision, immune function, and skin health
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Carrot