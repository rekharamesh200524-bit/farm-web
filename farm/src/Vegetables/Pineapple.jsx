import React from 'react'
import { useState } from "react"
import pineapple from "../assets/pineapple.webp"

function Pineapple() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-green-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-500 to-green-600 bg-clip-text text-transparent mb-4">
            🍍 Pineapple Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow sweet tropical pineapples with premium varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={pineapple} 
                  alt="pineapple" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-500 to-green-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹2,300</span>
                </div>
              </div>
            </div>

            {/* Pineapple Varieties */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-yellow-100">
              <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
                <span>🏆</span>
                Premium Varieties
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                  <span className="text-2xl text-yellow-600">👑</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Kew Variety</h4>
                    <p className="text-sm text-gray-600">Large fruits, commercial favorite</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-200">
                  <span className="text-2xl text-green-500">🌟</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Queen Variety</h4>
                    <p className="text-sm text-gray-600">Sweet, golden flesh</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border border-orange-200">
                  <span className="text-2xl text-orange-500">🌴</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Tropical Plant</h4>
                    <p className="text-sm text-gray-600">Loves warm, humid climate</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Benefits */}
            <div className="bg-gradient-to-r from-yellow-400 to-green-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>❤️</span>
                Health Benefits
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🍍</span>
                  <span>Rich in Vitamin C & bromelain</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🔄</span>
                  <span>Aids digestion & reduces inflammation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Boosts immune system</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💪</span>
                  <span>Promotes bone strength</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-green-100">
              <h2 className="text-2xl font-bold text-yellow-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Suckers/Slips */}
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Suckers/Slips (10 pcs)</h3>
                      <p className="text-sm text-gray-600">Kew, Queen varieties</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-yellow-700">₹700</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (20 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹150</span>
                </div>

                {/* Mulching Sheet */}
                <div className="flex justify-between items-center p-4 bg-brown-50 rounded-xl border-l-4 border-brown-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Mulching Sheet</h3>
                      <p className="text-sm text-gray-600">Weed control & moisture retention</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-brown-700">₹600</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl border-l-4 border-purple-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🧪</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">NPK, organic sprays</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-700">₹450</span>
                </div>

                {/* Tools */}
                <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Pineapple Farming Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-green-700">₹400</span>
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
                  <div className="text-xl font-bold text-green-600 mb-2">
                    Total: ₹{(2300 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-yellow-500 to-green-500 hover:from-yellow-600 hover:to-green-600 text-white shadow-lg'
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
              <h3 className="text-lg font-bold text-yellow-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Planting to Flowering:</span>
                  <span className="font-semibold">12-15 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Flowering to Harvest:</span>
                  <span className="font-semibold">5-6 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Duration:</span>
                  <span className="font-semibold">18-24 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Plant Lifespan:</span>
                  <span className="font-semibold">Produces 1-2 fruits</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-yellow-500 to-green-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Pineapple Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Mulching prevents weeds & retains moisture</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Plant suckers in well-drained soil</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>☀️</span>
                  <span>Full sunlight for sweet fruit development</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Moderate watering, avoid waterlogging</span>
                </div>
              </div>
            </div>

            {/* Unique Features */}
            <div className="bg-white rounded-2xl p-5 border-2 border-green-200">
              <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span>🌴</span>
                Tropical Special
              </h4>
              <div className="space-y-1 text-xs text-gray-600">
                <div>• Grows from vegetative parts (suckers/slips)</div>
                <div>• Each plant produces 1-2 pineapples</div>
                <div>• Requires warm climate (20-32°C)</div>
                <div>• Long growth cycle but worth the wait</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pineapple