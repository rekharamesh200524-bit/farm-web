import React from 'react'

import { useState } from "react"
import potato from "../assets/potato.jpg"

function Potato() {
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
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-brown-600 bg-clip-text text-transparent mb-5">
            🥔 Potato Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Complete solution for potato cultivation with certified seed tubers</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={potato} 
                alt="potato" 
                className="rounded-3xl shadow-2xl border-8 border-white transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-amber-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-2xl font-bold">₹1,800</span>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-amber-100">
              <h2 className="text-3xl font-bold text-amber-700 mb-6 flex items-center gap-3">
                <span className="text-4xl">📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seed Tubers */}
                <div className="flex justify-between items-center p-4 bg-amber-50 rounded-2xl border-l-4 border-amber-500 hover:bg-amber-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🥔</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seed Tubers (10 kg)</h3>
                      <p className="text-sm text-gray-600">Kufri Jyoti - Certified disease-free variety</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-amber-700 bg-white px-3 py-1 rounded-full">₹400</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-2xl border-l-4 border-yellow-500 hover:bg-yellow-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (10 kg)</h3>
                      <p className="text-sm text-gray-600">Soil enrichment and nutrient supply</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-yellow-700 bg-white px-3 py-1 rounded-full">₹80</span>
                </div>

                {/* Irrigation Pipes */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl border-l-4 border-blue-500 hover:bg-blue-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🚰</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Furrow Irrigation Pipes</h3>
                      <p className="text-sm text-gray-600">Simple watering setup for ridges</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-blue-700 bg-white px-3 py-1 rounded-full">₹400</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-2xl border-l-4 border-purple-500 hover:bg-purple-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🧪</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Sprays</h3>
                      <p className="text-sm text-gray-600">Urea, DAP, Bordeaux mixture for blight</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-purple-700 bg-white px-3 py-1 rounded-full">₹350</span>
                </div>

                {/* Tools */}
                <div className="bg-brown-50 rounded-2xl p-4 border-l-4 border-brown-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Specialized Potato Tools</h3>
                    </div>
                    <span className="text-xl font-bold text-brown-700 bg-white px-3 py-1 rounded-full">₹600</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
                      <div>
                        <div className="font-semibold">Spade (Phawda)</div>
                        <div className="text-xs text-gray-600">Digging ridges & harvesting</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <div>
                        <div className="font-semibold">Hoe</div>
                        <div className="text-xs text-gray-600">Earthing-up around plants</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⚔️</span>
                      <div>
                        <div className="font-semibold">Sickle</div>
                        <div className="text-xs text-gray-600">Cutting weeds</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🧤</span>
                      <div>
                        <div className="font-semibold">Gloves</div>
                        <div className="text-xs text-gray-600">Harvesting & soil handling</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-brown-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <label className="text-lg font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-20 px-3 py-2 border-2 border-amber-300 rounded-xl text-center font-bold text-amber-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600 mb-2">
                    Total: ₹{(1800 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg' 
                        : 'bg-gradient-to-r from-amber-500 to-brown-600 hover:from-amber-600 hover:to-brown-700 text-white shadow-xl'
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
              <div className="bg-amber-100 text-amber-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🥔</span>
                <p className="font-semibold">Certified Seeds</p>
              </div>
              <div className="bg-brown-100 text-brown-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🚰</span>
                <p className="font-semibold">Irrigation</p>
              </div>
              <div className="bg-yellow-100 text-yellow-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛠️</span>
                <p className="font-semibold">Special Tools</p>
              </div>
              <div className="bg-green-100 text-green-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛡️</span>
                <p className="font-semibold">Blight Protection</p>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white rounded-2xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-amber-800 mb-3 flex items-center gap-2">
                <span>💡</span>
                Potato Growing Tips
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-amber-500">•</span>
                  <span>Plant in ridges for better tuber development</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-500">•</span>
                  <span>Regular earthing-up prevents greening</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-500">•</span>
                  <span>Use Bordeaux mixture for blight control</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-500">•</span>
                  <span>Harvest when leaves turn yellow</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Potato