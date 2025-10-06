import { useState } from "react"
import maize from "../assets/maize.jpg"

function Maize() {
  const [val, setval] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const change = () => {
    setval(!val)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent mb-4">
            🌽 Maize Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Grow golden maize with high-yield hybrid varieties</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Image & Key Features */}
          <div className="space-y-6">
            {/* Image Card */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={maize} 
                  alt="maize" 
                  className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-2xl font-bold">₹1,900</span>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-yellow-100">
              <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
                <span>⭐</span>
                Key Benefits
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-yellow-500">🌾</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">High Yield Hybrids</h4>
                    <p className="text-sm text-gray-600">HQPM & Pusa HM series for maximum production</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-blue-500">🚰</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Efficient Irrigation</h4>
                    <p className="text-sm text-gray-600">Furrow system saves water and prevents diseases</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-green-500">🌱</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">Organic Nutrition</h4>
                    <p className="text-sm text-gray-600">Biofertilizers for healthy, chemical-free growth</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Growth Timeline */}
            <div className="bg-yellow-50 rounded-2xl p-6 border-2 border-yellow-200">
              <h4 className="font-bold text-yellow-800 mb-4 flex items-center gap-2">
                <span>⏰</span>
                Growth Timeline
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Germination</span>
                  <span className="font-semibold text-yellow-700 bg-white px-2 py-1 rounded">5-7 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Tasseling</span>
                  <span className="font-semibold text-yellow-700 bg-white px-2 py-1 rounded">50-60 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Silking</span>
                  <span className="font-semibold text-yellow-700 bg-white px-2 py-1 rounded">55-65 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Harvest</span>
                  <span className="font-semibold text-yellow-700 bg-white px-2 py-1 rounded">85-95 days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="space-y-6">
            {/* Kit Details */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-yellow-100">
              <h2 className="text-2xl font-bold text-yellow-700 mb-4 flex items-center gap-2">
                <span>📦</span>
                Kit Contents
              </h2>
              
              <div className="space-y-4">
                {/* Seeds */}
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🌱</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Seeds (1 kg hybrid)</h3>
                      <p className="text-sm text-gray-600">HQPM, Pusa HM series</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-yellow-700">₹300</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-amber-50 rounded-xl border-l-4 border-amber-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Compost (15 kg)</h3>
                      <p className="text-sm text-gray-600">Rich organic matter</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-amber-700">₹120</span>
                </div>

                {/* Irrigation */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🚰</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Furrow Irrigation</h3>
                      <p className="text-sm text-gray-600">Efficient watering system</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹500</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🧪</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Sprays</h3>
                      <p className="text-sm text-gray-600">Urea, potash, biofertilizers</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹400</span>
                </div>

                {/* Tools */}
                <div className="bg-amber-50 rounded-xl p-4 border-l-4 border-amber-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Farming Tools</h3>
                    </div>
                    <span className="text-lg font-bold text-amber-700">₹580</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">⛏️</span>
                      <span className="font-medium">Spade</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg">
                      <span className="text-lg">🔨</span>
                      <span className="font-medium">Hoe</span>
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
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-amber-100">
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
                  <div className="text-xl font-bold text-yellow-600 mb-2">
                    Total: ₹{(1900 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-md' 
                        : 'bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white shadow-lg'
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

            {/* Growing Tips */}
            <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-2xl p-5 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <span>💡</span>
                Growing Tips
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>🌾</span>
                  <span>Plant in ridges for better root development</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💧</span>
                  <span>Use furrow irrigation to prevent waterlogging</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌱</span>
                  <span>Earth up plants regularly for support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Maize