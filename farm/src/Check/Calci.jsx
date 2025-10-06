import React, { useState } from 'react'

function Calci() {
  const [val, setval] = useState('')
  const [valone, setvalone] = useState('')
  const [valtwo, setvaltwo] = useState('')

  const [wat, setwat] = useState('')
  const [watone, setwatone] = useState('')
  const [wattwo, setwattwo] = useState('')

  const [cost, setcost] = useState('')
  const [costone, setcostone] = useState('')
  const [costtwo, setcosttwo] = useState('')

  function calculateSeeds() {
    setvaltwo(valone * val)
  }

  function calculateWater() {
    setwattwo(watone * wat)
  }

  function calculateCost() {
    setcosttwo(costone - cost)
  }

  function resetAll() {
    setval('')
    setvalone('')
    setvaltwo('')
    setwat('')
    setwatone('')
    setwattwo('')
    setcost('')
    setcostone('')
    setcosttwo('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-4">🌱 Farm Calculator</h1>
          <p className="text-green-600 text-lg">Calculate your farming needs with precision</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Seed Calculator */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-green-200 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-green-600">🌿</span>
              </div>
              <h2 className="text-xl font-semibold text-green-800">Seed Calculator</h2>
            </div>
            
            <div className="space-y-4">
              <input 
                type="number" 
                value={val} 
                onChange={(e) => setval(e.target.value)} 
                placeholder="Area in sq ft" 
                className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 placeholder-green-400"
              />
              <input 
                type="number" 
                value={valone} 
                onChange={(e) => setvalone(e.target.value)} 
                placeholder="Plants per sq ft" 
                className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 placeholder-green-400"
              />
              <input 
                type="number" 
                value={valtwo} 
                onChange={(e) => setvaltwo(e.target.value)} 
                placeholder="Total seeds needed"
                readOnly
                className="w-full px-4 py-3 border border-green-500 rounded-lg bg-green-100 text-green-800 font-semibold"
              />
              <button 
                onClick={calculateSeeds}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center"
              >
                <span className="mr-2">📊</span>
                Calculate Seeds
              </button>
            </div>
          </div>

          {/* Water Calculator */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-200 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-blue-600">💧</span>
              </div>
              <h2 className="text-xl font-semibold text-blue-800">Water Calculator</h2>
            </div>
            
            <div className="space-y-4">
              <input 
                type="number" 
                value={wat} 
                onChange={(e) => setwat(e.target.value)} 
                placeholder="Water per plant (L)" 
                className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-blue-50 placeholder-blue-400"
              />
              <input 
                type="number" 
                value={watone} 
                onChange={(e) => setwatone(e.target.value)} 
                placeholder="Number of plants" 
                className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-blue-50 placeholder-blue-400"
              />
              <input 
                type="number" 
                value={wattwo} 
                onChange={(e) => setwattwo(e.target.value)} 
                placeholder="Total water needed (L)"
                readOnly
                className="w-full px-4 py-3 border border-blue-500 rounded-lg bg-blue-100 text-blue-800 font-semibold"
              />
              <button 
                onClick={calculateWater}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center"
              >
                <span className="mr-2">💦</span>
                Calculate Water
              </button>
            </div>
          </div>

          {/* Cost Calculator */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-amber-200 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-amber-600">💰</span>
              </div>
              <h2 className="text-xl font-semibold text-amber-800">Cost Calculator</h2>
            </div>
            
            <div className="space-y-4">
              <input 
                type="number" 
                value={cost} 
                onChange={(e) => setcost(e.target.value)} 
                placeholder="Input costs" 
                className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-amber-50 placeholder-amber-400"
              />
              <input 
                type="number" 
                value={costone} 
                onChange={(e) => setcostone(e.target.value)} 
                placeholder="Expected yield value" 
                className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-amber-50 placeholder-amber-400"
              />
              <input 
                type="number" 
                value={costtwo} 
                onChange={(e) => setcosttwo(e.target.value)} 
                placeholder="Net profit"
                readOnly
                className="w-full px-4 py-3 border border-amber-500 rounded-lg bg-amber-100 text-amber-800 font-semibold"
              />
              <button 
                onClick={calculateCost}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center"
              >
                <span className="mr-2">📈</span>
                Calculate Profit
              </button>
            </div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="text-center mt-8">
          <button 
            onClick={resetAll}
            className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center mx-auto"
          >
            <span className="mr-2">🔄</span>
            Reset All Calculators
          </button>
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-6 border border-green-200">
          <h3 className="text-lg font-semibold text-green-800 mb-4">🌾 Farming Tips</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-green-700">
            <div className="bg-green-50 p-4 rounded-lg">
              <strong>Seed Planning:</strong> Consider soil type and climate when calculating seed density.
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <strong>Water Management:</strong> Adjust water needs based on rainfall and evaporation rates.
            </div>
            <div className="bg-amber-50 p-4 rounded-lg">
              <strong>Cost Analysis:</strong> Include labor, equipment, and maintenance in your cost calculations.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calci