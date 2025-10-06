import land from "../assets/land.webp"
import crop from "../assets/crop.jpg"
import eq from "../assets/eq.jpg"
import nin from "../assets/90.jpg"
import calci from "../assets/calci.jpg"
import { Link } from "react-router-dom"

function Check() {
    const checkList =[
      {id:1, name:"Land Assessment", img:land, link: "/Land"},
      {id:2, name:"Crop Selection", img:crop, link: "/Crop"},
      {id:3, name:"Equipment Basics", img:eq, link: "/Equip"},
      {id:4, name:"📅 90-Day Quick Start Plan", img:nin, link: "/Plan"},
      {id:5, name:"Farm Calculator", img:calci, link: "/Calci"},
    ]
    
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-green-50 to-amber-100 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Farm Planning Tools</h1>
          <p className="text-xl text-amber-800 max-w-2xl mx-auto">
            Essential resources to plan and manage your farming activities effectively
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {checkList.map((e) => (
            <div 
              key={e.id} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-amber-200 group"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={e.img} 
                  alt={e.name}
                  className="w-full h-full  group-hover:scale-110 transition-transform duration-300"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/10 to-transparent"></div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h2 className="text-xl font-bold text-amber-900 mb-4 line-clamp-2">
                  {e.name}
                </h2>
                
                <Link 
                  to={e.link}
                  className="inline-flex items-center justify-center w-full bg-gradient-to-r from-amber-700 to-green-700 hover:from-amber-800 hover:to-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:shadow-lg group/btn"
                >
                  <span>Explore Tool</span>
                  <svg 
                    className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-amber-100 to-green-100 rounded-2xl p-8 shadow-lg border border-amber-300 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-amber-900 mb-4">Need Personalized Help?</h3>
            <p className="text-amber-800 mb-6">
              Get expert guidance tailored to your specific farming needs and location
            </p>
            <div className="bg-gradient-to-r from-amber-700 to-green-700 hover:from-amber-800 hover:to-green-800 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg">
              Consult an Expert
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Check