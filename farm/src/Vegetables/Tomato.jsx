import { useState } from "react"
import tomato from "../assets/tomato.jpg"

function Tomato() {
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
            🍅 Tomato Growing Kit
          </h1>
          <p className="text-xl text-gray-600">Complete organic solution for home gardening</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={tomato} 
                alt="tomato" 
                className="rounded-3xl shadow-2xl border-8 border-white transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-red-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-2xl font-bold">₹1,700</span>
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
                      <p className="text-sm text-gray-600">Pusa Ruby/Arka Vikas - High yield variety</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-green-700 bg-white px-3 py-1 rounded-full">₹150</span>
                </div>

                {/* Compost */}
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-2xl border-l-4 border-yellow-500 hover:bg-yellow-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💩</span>
                    <div>
                      <h3 className="font-bold text-gray-800">FYM/Compost (10 kg)</h3>
                      <p className="text-sm text-gray-600">Enriches soil with organic nutrients</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-yellow-700 bg-white px-3 py-1 rounded-full">₹80</span>
                </div>

                {/* Drip Kit */}
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl border-l-4 border-blue-500 hover:bg-blue-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💧</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Drip Kit (50 plants)</h3>
                      <p className="text-sm text-gray-600">Water conservation system</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-blue-700 bg-white px-3 py-1 rounded-full">₹600</span>
                </div>

                {/* Fertilizers */}
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-2xl border-l-4 border-purple-500 hover:bg-purple-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🧪</span>
                    <div>
                      <h3 className="font-bold text-gray-800">Fertilizers & Sprays</h3>
                      <p className="text-sm text-gray-600">NPK, vermicompost, neem oil</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-purple-700 bg-white px-3 py-1 rounded-full">₹300</span>
                </div>

                {/* Tools */}
                <div className="bg-gray-50 rounded-2xl p-4 border-l-4 border-gray-500">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🛠️</span>
                      <h3 className="font-bold text-gray-800">Gardening Tools Kit</h3>
                    </div>
                    <span className="text-xl font-bold text-gray-700 bg-white px-3 py-1 rounded-full">₹500</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🔨</span>
                      <span>Khurpi (hand hoe)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🚿</span>
                      <span>Hand Sprayer</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">💦</span>
                      <span>Watering Can</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🧤</span>
                      <span>Gardening Gloves</span>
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
                    className="w-20 px-3 py-2 border-2 border-green-300 rounded-xl text-center font-bold text-green-700 focus:outline-none focus:border-green-500"
                  />
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600 mb-2">
                    Total: ₹{(1700 * quantity).toLocaleString()}
                  </div>
                  <button 
                    onClick={change}
                    className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                      val 
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg' 
                        : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-xl'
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
                <span className="text-2xl block mb-2">🌱</span>
                <p className="font-semibold">Organic</p>
              </div>
              <div className="bg-green-100 text-green-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">💧</span>
                <p className="font-semibold">Drip Kit</p>
              </div>
              <div className="bg-yellow-100 text-yellow-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">🛠️</span>
                <p className="font-semibold">Tools</p>
              </div>
              <div className="bg-blue-100 text-blue-700 text-center p-4 rounded-2xl">
                <span className="text-2xl block mb-2">📖</span>
                <p className="font-semibold">Guide</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tomato