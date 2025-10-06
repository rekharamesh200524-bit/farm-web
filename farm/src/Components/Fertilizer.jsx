import { useState } from "react"

function Fertilizer() {
  const fer = [
    {id:1, name:"Urea", purpose:"Provides nitrogen (46% N)", Use: "Wheat, rice, maize, sugarcane", Price:"₹7 per kg"},
    {id:2, name:"Diammonium Phosphate (DAP) – Nitrogen + Phosphorus (18:46:0)", Use:"Paddy, wheat, pulses, oilseeds", Price:"₹30 per kg"},
    {id:3, name:"Single Super Phosphate (SSP) – Phosphorus + Sulphur (16% P2O5)", Use:"Pulses, oilseeds, groundnut", Price:"₹6 per kg"},
    {id:4, name:"Muriate of Potash (MOP) – Potassium (60% K2O)", Use:"Sugarcane, potato, fruits, vegetables", Price:"₹17 per kg"},
    {id:5, name:"Farmyard Manure (FYM)", Use:"All crops, improves soil structure", Price:"₹3 per kg"},
    {id:6, name:"Vermicompost", Use:"Vegetables, fruits, flowers", Price:"₹8 per kg"},
    {id:7, name:"Neem Cake (oil cake residue)", Use:"Acts as fertilizer + pest repellent", Price:"₹30 per kg"},
    {id:8, name:"Compost (kitchen/plant waste)", Use:"All crops, improves fertility", Price:"₹6 per kg"},
    {id:9, name:"Rhizobium Culture (Nitrogen fixation for pulses)", Use:"Soybean, chickpea, pigeon pea", Price:"₹120 per kg packet"},
    {id:10, name:"Azotobacter / Azospirillum", Use:"Cereals like maize, wheat, paddy", Price:"₹150 per kg"},
    {id:11, name:"Blue-Green Algae (BGA) & Azolla", Use:"Paddy fields, nitrogen fixation", Price:"₹120 per kg"},
    {id:12, name:"Phosphate Solubilizing Bacteria (PSB)", Use:"All crops for phosphorus uptake", Price:"₹150 per kg"}
  ]
  
  const [cartStates, setCartStates] = useState(fer.map(() => false))

  const change = (index) => {
    setCartStates(prev => prev.map((state, i) => i === index ? !state : state))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-emerald-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center mb-4 bg-gradient-to-r from-amber-800 to-emerald-800 text-white px-8 py-4 rounded-2xl shadow-lg">
            <span className="text-3xl mr-3">🌱</span>
            <h1 className="text-4xl font-bold">Agro Fertilizers</h1>
            <span className="text-3xl ml-3">🌾</span>
          </div>
          <p className="text-lg text-amber-800 max-w-2xl mx-auto bg-amber-50 px-6 py-3 rounded-lg border border-amber-200">
            Nourishing your crops with premium quality fertilizers for bountiful harvests
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fer.map((e, index) => (
            <div 
              key={e.id} 
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-amber-200 overflow-hidden hover:border-emerald-300 group"
            >
              {/* Card Header with Brown Theme */}
              <div className="bg-gradient-to-r from-amber-700 to-amber-600 p-4">
                <h1 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-amber-50 transition-colors">
                  {e.name}
                </h1>
                {e.purpose && (
                  <div className="bg-amber-800 bg-opacity-50 px-3 py-1 rounded-full inline-block border border-amber-400">
                    <h2 className="text-sm text-amber-100">
                      {e.purpose}
                    </h2>
                  </div>
                )}
              </div>

              <div className="p-6">
                {/* Usage Section */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <h3 className="text-sm font-semibold text-amber-800">Recommended For:</h3>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
                    {e.Use}
                  </p>
                </div>

                {/* Price Section */}
                <div className="mb-6 p-4 bg-gradient-to-r from-amber-50 to-emerald-50 rounded-lg border border-amber-200">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                    <h3 className="text-xs font-semibold text-amber-700">PRICE</h3>
                  </div>
                  <h2 className="text-2xl font-bold text-amber-800">{e.Price}</h2>
                </div>

                {/* Quantity Input */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-amber-800 mb-2 flex items-center gap-2">
                    <span className="text-amber-600">⚖️</span>
                    Quantity (kg)
                  </label>
                  <input 
                    type="number" 
                    min="1"
                    defaultValue="1"
                    className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-amber-50"
                  />
                </div>

                {/* Add to Cart Button */}
                <button 
                  onClick={() => change(index)}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                    cartStates[index] 
                      ? "bg-emerald-700 text-white hover:bg-emerald-800 border-2 border-emerald-800 shadow-lg" 
                      : "bg-gradient-to-r from-amber-600 to-emerald-600 text-white hover:from-amber-700 hover:to-emerald-700 border-2 border-amber-700 shadow-md hover:shadow-lg"
                  }`}
                >
                  {cartStates[index] ? (
                    <>
                      <span className="text-lg">✓</span>
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <span className="text-lg">🛒</span>
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-12 bg-gradient-to-r from-amber-800 to-emerald-800 rounded-2xl shadow-lg p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="text-3xl mb-3">🌾</div>
              <h3 className="text-xl font-bold mb-2">12+ Fertilizers</h3>
              <p className="text-amber-100">Complete range for all crops</p>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="text-xl font-bold mb-2">Best Prices</h3>
              <p className="text-amber-100">Competitive market rates</p>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-3">🚜</div>
              <h3 className="text-xl font-bold mb-2">Farm Tested</h3>
              <p className="text-amber-100">Proven results in fields</p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-amber-700 text-sm bg-amber-50 px-4 py-3 rounded-lg border border-amber-200 inline-flex items-center gap-2">
            <span className="text-amber-600">💡</span>
            All prices are indicative and may vary based on location and quantity
          </p>
        </div>
      </div>
    </div>
  )
}

export default Fertilizer