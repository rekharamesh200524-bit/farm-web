import { useState } from "react"
import papaya from "../assets/papaya.webp"

function Papaya() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent mb-4">
            🍈 Papaya Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow sweet, tropical papayas with fast-growing hybrid varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={papaya} 
                  alt="papaya" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹2,100</span>
                </div>
              </div>
            </div>

            {/* Papaya Varieties */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-100">
              <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                <span>🏆</span>
                Premium Varieties
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border border-orange-200">
                  <span className="text-2xl text-orange-500">👩</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Red Lady</h4>
                    <p className="text-sm text-gray-600">Dwarf variety, sweet red flesh</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                  <span className="text-2xl text-yellow-500">🌟</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Pusa Delicious</h4>
                    <p className="text-sm text-gray-600">High yield, disease resistant</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-200">
                  <span className="text-2xl text-red-500">⚡</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Fast Growth</h4>
                    <p className="text-sm text-gray-600">Fruits in 6-9 months</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Benefits */}
            <div className="bg-gradient-to-r from-orange-400 to-yellow-400 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <span>❤️</span>
                Health Benefits
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🍈</span>
                  <span>Rich in Vitamin C & A</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🔄</span>
                  <span>Excellent for digestion</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span>Powerful antioxidant properties</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌿</span>
                  <span>Papain enzyme aids protein digestion</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-yellow-100">
              <h2 className="text-2xl font-bold text-orange-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (50g hybrid)</h3>
                      <p className="text-sm text-gray-600">Red Lady, Pusa Delicious</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-orange-700">₹250</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (15 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic nutrition</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-yellow-700">₹120</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Drip Irrigation Setup</h3>
                      <p className="text-sm text-gray-600">Consistent watering system</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹700</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Pest Control</h3>
                      <p className="text-sm text-gray-600">Organic manure, neem oil, fungicide</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹450</span>
                </div>

                {/* Tools */}
                <div className="bg-yellow-50 rounded-xl p-4 border-l-4 border-yellow-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Papaya Farming Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-yellow-700">₹580</span>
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
                  <div className="mt-2 text-xs text-red-600 flex items-center gap-1">
                    <span>⚠️</span>
                    <span>Essential for papaya latex protection</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <label className="font-semibold text-gray-700">Quantity:</label>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="w-16 px-2 py-1 border-2 border-orange-300 rounded-lg text-center font-bold text-orange-700 focus:outline-none focus:border-orange-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-xl font-bold text-yellow-600 mb-2">
                    Total: ₹{(2100 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white shadow-lg'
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
            <div className="bg-orange-50 rounded-2xl p-5 border-2 border-orange-200">
              <h3 className="text-lg font-bold text-orange-800 mb-3 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Germination:</span>
                  <span className="font-semibold">2-3 weeks</span>
                </div>
                <div className="flex justify-between">
                  <span>First Flowering:</span>
                  <span className="font-semibold">5-6 months</span>
                </div>
                <div className="flex justify-between">
                  <span>First Harvest:</span>
                  <span className="font-semibold">6-9 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Plant Lifespan:</span>
                  <span className="font-semibold">3-4 years</span>
                </div>
              </div>
            </div>

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Papaya Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Plant multiple seeds, thin to strongest plants</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🧤</span>
                  <span>Always wear gloves - papaya latex irritates skin</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Regular watering crucial but avoid waterlogging</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>☀️</span>
                  <span>Full sunlight for sweet fruit development</span>
                </div>
              </div>
            </div>

            {/* Papaya Latex Warning */}
            <div className="bg-red-50 rounded-2xl p-5 border-2 border-red-200">
              <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                <span>⚠️</span>
                Papaya Latex Safety
              </h4>
              <div className="space-y-1 text-xs text-gray-700">
                <div>• Milky latex can cause skin irritation and allergies</div>
                <div>• Always wear gloves when handling plants</div>
                <div>• Wash hands thoroughly after gardening</div>
                <div>• Latex is most abundant in green fruits and leaves</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Papaya