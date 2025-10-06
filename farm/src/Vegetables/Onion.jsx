import { useState } from "react"
import onion from "../assets/onion.jpg"

function Onion() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            🧅 Onion Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Complete solution for growing premium quality onions at home</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={onion} 
                alt="onion" 
                className="rounded-3xl shadow-2xl border-8 border-white transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-purple-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-2xl font-bold">₹1,800</span>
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
                <div className="flex justify-between items-center p-4 bg-pink-50 rounded-2xl border-l-4 border-pink-500 hover:bg-pink-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (100g)</h3>
                      <p className="text-sm text-gray-600">Pusa Red / Nashik Red - Premium varieties</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-pink-700 bg-white px-3 py-1 rounded-full">₹250</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-amber-50 rounded-2xl border-l-4 border-amber-500 hover:bg-amber-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Compost (10 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic matter for bulb development</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-amber-700 bg-white px-3 py-1 rounded-full">₹80</span>
                </div>

                {/* Sprinkler Set */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl border-l-4 border-blue-500 hover:bg-blue-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💦</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Sprinkler Set (Small)</h3>
                      <p className="text-sm text-gray-600">Fine water spray for optimal bulb growth</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-blue-700 bg-white px-3 py-1 rounded-full">₹700</span>
                </div>

                {/* Fertilizers & Pest Control */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-2xl border-l-4 border-green-500 hover:bg-green-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Neem cake, pheromone traps for protection</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-green-700 bg-white px-3 py-1 rounded-full">₹300</span>
                </div>

                {/* Tools */}
                <div className="bg-purple-50 rounded-2xl p-4 border-l-4 border-purple-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Onion Gardening Tools</h3>
                    </div>
                    <span className="text-xl font-bold text-purple-700 bg-white px-3 py-1 rounded-full">₹500</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🪴</span>
                      <div>
                        <div className="font-semibold">Hand Trowel</div>
                        <div className="text-xs text-gray-600">For transplanting seedlings</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <div>
                        <div className="font-semibold">Khurpi</div>
                        <div className="text-xs text-gray-600">Weeding in narrow rows</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🚿</span>
                      <div>
                        <div className="font-semibold">Hand Sprayer</div>
                        <div className="text-xs text-gray-600">For foliar sprays</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🧤</span>
                      <div>
                        <div className="font-semibold">Gloves</div>
                        <div className="text-xs text-gray-600">Protection from soil & sprays</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-pink-100">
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
                    Total: ₹{(1800 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg' 
                        : 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-xl'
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
                <span className="text-2xl block mb-2">🧅</span>
                <p className="font-semibold">Premium Seeds</p>
              </div>
              <div className="bg-pink-100 text-pink-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">💦</span>
                <p className="font-semibold">Sprinkler System</p>
              </div>
              <div className="bg-green-100 text-green-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛡️</span>
                <p className="font-semibold">Pest Control</p>
              </div>
              <div className="bg-amber-100 text-amber-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛠️</span>
                <p className="font-semibold">Special Tools</p>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white rounded-2xl p-6 border-2 border-purple-200">
              <h3 className="text-xl font-bold text-purple-800 mb-3 flex items-center gap-2">
                <span>💡</span>
                Onion Growing Tips
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Transplant seedlings when 6-8 inches tall</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Use sprinkler for even water distribution</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Pheromone traps control onion flies</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Harvest when tops fall over naturally</span>
                </div>
              </div>
            </div>

            {/* Special Benefits */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <span>🌟</span>
                Why Choose This Kit?
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>✅</span>
                  <span>Pusa Red & Nashik Red - High yield varieties</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✅</span>
                  <span>Special sprinkler for perfect bulb formation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✅</span>
                  <span>Organic pest control with neem cake</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✅</span>
                  <span>Tools designed for onion bed maintenance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Onion