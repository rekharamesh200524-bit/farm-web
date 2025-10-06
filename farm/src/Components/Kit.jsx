import React from 'react'
import { Link } from 'react-router-dom'

function Kit() {
  const items = [
    {id:1, name: "Tomato Kit", price: "₹1,700", link:"/Tomato", emoji: "🍅"},
    {id:2, name:"Potato Kit", price:"₹1,800", link:"/Potato", emoji: "🥔"},
    {id:3, name:"Onion Kit", price:"₹1,800", link:"/Onion", emoji: "🧅"},
    {id:4, name:"Chilli Kit", price:"₹1,830", link:"/Chilli", emoji: "🌶️"},
    {id:5, name:"Brinjal Kit", price:"₹1,780", link:"/Brinjal", emoji: "🍆"},
    {id:6, name:"Cucumber Kit", price:"₹1,750", link:"/Cucumber", emoji: "🥒"},
    {id:7, name:"Carrot Kit", price:"₹1,600", link:"/Carrot", emoji: "🥕"},
    {id:8, name:"Maize Kit", price:"₹1,900", link:"/Maize", emoji: "🌽"},
    {id:9, name:"Mango Sapling Kit", price:"₹2,200", link:"/Mango", emoji: "🥭"},
    {id:10, name:"Banana Kit", price:"₹2,500", link:"/Banana", emoji: "🍌"},
    {id:11, name:"Garlic Kit", price:"₹1,850", link:"/Garlic", emoji: "🧄"},
    {id:12, name:"Bitter Gourd Kit", price:"₹1,900", link:"/Bitter", emoji: "🥒"},
    {id:13, name:"Watermelon Kit", price:"₹2,000", link:"/Watermelon", emoji: "🍉"},
    {id:14, name:"Citrus Kit (Orange/Sweet Lime)", price:"₹2,300", link:"/Citrus", emoji: "🍊"},
    {id:15, name:"Papaya Kit", price:"₹2,100", link:"/Papaya", emoji: "🍈"},
    {id:16, name:"Cauliflower Kit", price:"₹1,750", link:"/Cauliflower", emoji: "🥦"},
    {id:17, name:"Cabbage Kit", price:"₹1,700", link:"/Cabbage", emoji: "🥬"},
    {id:18, name:"Pineapple Kit", price:"₹2,300", link:"/Pineapple", emoji: "🍍"},
    {id:19, name:"Grapes Kit", price:"₹2,800", link:"/Grape", emoji: "🍇"},
    {id:20, name:"Groundnut Kit", price:"₹1,600", link:"/Groundnut", emoji: "🥜"}
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-brown-50 py-8 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3 mb-4">
          <span className="text-4xl">🌿</span>
          <h1 className="text-4xl font-bold text-brown-900">Organic Gardening Kits</h1>
          <span className="text-4xl">🌱</span>
        </div>
        <p className="text-brown-700 text-lg max-w-2xl mx-auto">
          Discover our premium collection of gardening kits. Each kit contains everything you need to start your organic garden.
        </p>
      </div>

      {/* Grid Layout - 2 cards per row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {items.map((item) => (
          <div 
            key={item.id} 
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-green-300 hover:border-green-500 overflow-hidden transform hover:-translate-y-1"
          >
            {/* Card Content - Rectangular layout */}
            <div className="p-6 flex flex-col h-full">
              {/* Header section with emoji */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-3xl">{item.emoji}</span>
                  <h3 className="text-xl font-bold text-brown-900">
                    {item.name}
                  </h3>
                </div>
                <div className="text-green-600 text-xl bg-green-100 p-2 rounded-full">
                  🌟
                </div>
              </div>
              
              {/* Price section */}
              <div className="mb-6 flex items-center gap-3">
                <span className="text-3xl font-bold text-green-700 bg-green-50 px-3 py-1 rounded-lg border border-green-200">
                  {item.price}
                </span>
                <span className="text-brown-600 text-sm font-medium bg-brown-50 px-2 py-1 rounded border border-brown-200">
                  per kit
                </span>
              </div>

              {/* Features */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded-full border border-green-200">
                    🌱 Organic Seeds
                  </span>
                  <span className="text-xs font-medium bg-brown-100 text-brown-800 px-2 py-1 rounded-full border border-brown-200">
                    💧 Nutrients
                  </span>
                  <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded-full border border-green-200">
                    📖 Guide
                  </span>
                </div>
              </div>

              {/* Bottom section with button */}
              <div className="mt-auto flex justify-between items-center pt-4 border-t border-green-200">
                <span className="text-brown-700 text-sm font-medium flex items-center gap-1">
                  <span>🕒</span>
                  Easy to grow
                </span>
                <Link 
                  to={item.link}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-brown-600 hover:from-green-700 hover:to-brown-700 text-white rounded-lg transition-all duration-300 font-semibold group shadow-md hover:shadow-lg"
                >
                  Explore
                  <span className="group-hover:translate-x-1 transition-transform duration-200 text-lg">
                    {'\u2192'}
                  </span>
                </Link>
              </div>
            </div>

            {/* Bottom accent border */}
            <div className="h-1 bg-gradient-to-r from-green-500 via-brown-500 to-green-500"></div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="text-center mt-12 bg-white rounded-2xl p-6 max-w-4xl mx-auto border-2 border-green-300 shadow-lg">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="text-2xl">💚</span>
          <h3 className="text-xl font-bold text-brown-900">Why Choose Our Kits?</h3>
          <span className="text-2xl">🌍</span>
        </div>
        <p className="text-brown-700 mb-4">
          All kits include 100% organic seeds, premium soil nutrients, and detailed growing instructions for successful gardening!
        </p>
        <div className="flex justify-center gap-6 text-sm text-brown-600">
          <span className="flex items-center gap-1">
            <span>✅</span> Certified Organic
          </span>
          <span className="flex items-center gap-1">
            <span>🚚</span> Free Shipping
          </span>
          <span className="flex items-center gap-1">
            <span>📞</span> Expert Support
          </span>
        </div>
      </div>
    </div>
  )
}

export default Kit