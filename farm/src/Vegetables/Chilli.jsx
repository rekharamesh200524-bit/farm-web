import React from 'react'
import { useState } from "react"
import chilli from "../assets/chilli.webp"

function Chilli() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent mb-4">
            🌶️ Chilli Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow your own spicy Pusa Jwala and G-4 chillies at home</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={chilli} 
                alt="chilli" 
                className="rounded-3xl shadow-2xl border-8 border-white transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-red-500 to-green-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-2xl font-bold">₹1,830</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white px-4 py-2 rounded-2xl shadow-lg border-2 border-red-200">
                <span className="text-sm font-bold text-red-600 flex items-center gap-1">
                  <span>🌶️</span>
                  Hot & Spicy Varieties
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-red-100">
              <h2 className="text-3xl font-bold text-red-700 mb-6 flex items-center gap-3">
                <span className="text-4xl">📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-2xl border-l-4 border-green-500 hover:bg-green-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (10g hybrid)</h3>
                      <p className="text-sm text-gray-600">Pusa Jwala / G-4 - High yield spicy varieties</p>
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
                      <p className="text-sm text-gray-600">Rich organic matter for healthy growth</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-amber-700 bg-white px-3 py-1 rounded-full">₹80</span>
                </div>

                {/* Drip Kit */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl border-l-4 border-blue-500 hover:bg-blue-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Drip Kit</h3>
                      <p className="text-sm text-gray-600">Ideal for consistent chilli crop irrigation</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-blue-700 bg-white px-3 py-1 rounded-full">₹600</span>
                </div>

                {/* Fertilizers & Sprays */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-2xl border-l-4 border-purple-500 hover:bg-purple-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🧪</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Sprays</h3>
                      <p className="text-sm text-gray-600">Vermicompost, neem oil, organic sprays</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-purple-700 bg-white px-3 py-1 rounded-full">₹350</span>
                </div>

                {/* Tools */}
                <div className="bg-red-50 rounded-2xl p-4 border-l-4 border-red-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Chilli Gardening Tools</h3>
                    </div>
                    <span className="text-xl font-bold text-red-700 bg-white px-3 py-1 rounded-full">₹600</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <div>
                        <div className="font-semibold">Khurpi</div>
                        <div className="text-xs text-gray-600">Loosening soil & weeding</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🚿</span>
                      <div>
                        <div className="font-semibold">Hand Sprayer</div>
                        <div className="text-xs text-gray-600">Pesticide/fungicide application</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">💦</span>
                      <div>
                        <div className="font-semibold">Watering Can</div>
                        <div className="text-xs text-gray-600">Early nursery irrigation</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🧤</span>
                      <div>
                        <div className="font-semibold">Gloves</div>
                        <div className="text-xs text-gray-600">Protection while handling plants</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-green-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <label className="text-lg font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-20 px-3 py-2 border-2 border-red-300 rounded-xl text-center font-bold text-red-700 focus:outline-none focus:border-red-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-2">
                    Total: ₹{(1830 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg' 
                        : 'bg-gradient-to-r from-red-500 to-green-600 hover:from-red-600 hover:to-green-700 text-white shadow-xl'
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
              <div className="bg-red-100 text-red-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🌶️</span>
                <p className="font-semibold">Spicy Varieties</p>
              </div>
              <div className="bg-green-100 text-green-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">💧</span>
                <p className="font-semibold">Drip Irrigation</p>
              </div>
              <div className="bg-yellow-100 text-yellow-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛡️</span>
                <p className="font-semibold">Organic Care</p>
              </div>
              <div className="bg-purple-100 text-purple-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛠️</span>
                <p className="font-semibold">Complete Tools</p>
              </div>
            </div>

            {/* Chilli Varieties Info */}
            <div className="bg-white rounded-2xl p-6 border-2 border-red-200">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                <span>🌡️</span>
                Chilli Heat Levels & Uses
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🟢</span>
                    <h4 className="font-bold text-green-800">Pusa Jwala</h4>
                  </div>
                  <p className="text-sm text-gray-700">Medium heat, perfect for daily cooking and pickles</p>
                </div>
                <div className="bg-red-50 p-4 rounded-xl border border-red-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🔴</span>
                    <h4 className="font-bold text-red-800">G-4 Hybrid</h4>
                  </div>
                  <p className="text-sm text-gray-700">High heat, excellent for spicy dishes and drying</p>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-red-500 to-green-500 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span>💡</span>
                Chilli Growing Tips
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Start in nursery beds for better germination</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Use drip irrigation to prevent fungal diseases</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Neem oil sprays control pests organically</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>☀️</span>
                  <span>Full sunlight for maximum spice development</span>
                </div>
              </div>
            </div>

            {/* Harvest Info */}
            <div className="bg-white rounded-2xl p-6 border-2 border-green-200">
              <div className="flex items-center gap-4">
                <div className="text-4xl">🟢🔴</div>
                <div>
                  <h4 className="font-bold text-gray-800">Harvest Both Green & Red Chillies</h4>
                  <p className="text-sm text-gray-600">Pick green chillies early or wait for them to turn red for higher capsaicin content</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chilli