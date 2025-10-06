import Banner from "./Banner"
import check from "../assets/check.jpg"
import kit from "../assets/kit.jpg"
import cal from "../assets/cal.webp"
import irr from "../assets/irr.jpg"
import gui from "../assets/gui.jpg"
import fer from "../assets/fer.png"
import { Link} from "react-router-dom"

function Home() {
  const list =[
    {id:1,name:"Farm Planning Checklist",img:check, link: "/Check"},
    {id:2, name:"Farming Beginner's Physical Starter Kit", img:kit, link: "/Kit"},
    {id:3, name:"Seasonal Farming Calendar", img:cal, link: "/Calendar"},
    {id:4, name:"Irrigation Methods", img:irr, link: "/Irrigation"},
    {id:5, name:"Purchase Fertilizer", img:fer, link: "/Fertilizer"},
    {id:6, name:"Contact for Assistance", img:gui, link: "/Guid"}
  ]
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/90 via-amber-50/80 to-emerald-50/90 relative overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-20 bg-repeat" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2334d399' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      {/* More Visible Decorative Elements */}
      <div className="absolute top-8 left-6 text-green-400 text-7xl opacity-40 animate-float">🌾</div>
      <div className="absolute top-16 right-10 text-amber-400 text-5xl opacity-40 animate-float" style={{animationDelay: '1s'}}>🌱</div>
      <div className="absolute bottom-24 left-12 text-emerald-400 text-6xl opacity-40 animate-float" style={{animationDelay: '2s'}}>🍃</div>
      <div className="absolute bottom-12 right-14 text-green-500 text-7xl opacity-30 animate-float" style={{animationDelay: '1.5s'}}>🚜</div>
      <div className="absolute top-1/3 left-1/4 text-amber-300 text-4xl opacity-30 animate-pulse">🌻</div>
      <div className="absolute bottom-1/3 right-1/4 text-emerald-300 text-5xl opacity-30 animate-bounce">🌽</div>

      {/* Animated Background Shapes */}
      <div className="absolute -top-20 -left-20 w-60 h-60 bg-green-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-amber-200 rounded-full opacity-15 animate-ping"></div>
      <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-emerald-200 rounded-full opacity-10 animate-bounce"></div>
      
      <div className="relative z-10">
        <Banner/>
        <div className="max-w-6xl mx-auto px-4 sm:px-5 lg:px-8 py-12">
          <h2 className="text-4xl font-bold text-green-900 text-center mb-12 relative">
            <span className="bg-white/80 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-xl border border-green-200 inline-block transform hover:scale-105 transition-transform duration-300">
              <span className="text-5xl mr-3">🌾</span>
              Farming Resources
              <span className="block w-20 h-1 bg-gradient-to-r from-green-500 to-amber-500 rounded-full mx-auto mt-3"></span>
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {list.map((e)=>{
              return (
                <div key={e.id} className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2 border-green-100 hover:border-green-300 flex flex-col h-full relative">
                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-amber-500/0 group-hover:from-green-500/5 group-hover:to-amber-500/5 transition-all duration-500 z-0"></div>
                  
                  {/* Card Image */}
                  <div className="w-full h-48 overflow-hidden flex-shrink-0 relative z-10">
                    <img 
                      src={e.img} 
                      alt={e.name}
                      className="w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500"></div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow relative z-10">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex-grow group-hover:text-green-800 transition-colors duration-300">
                      {e.name}
                    </h3>
                    <Link 
                      to={e.link}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2 group/btn"
                    >
                      Explore Now
                      <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                    </Link>
                  </div>
                  
                  {/* Corner Accent */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              )
            })}
          </div>

          {/* Bottom CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-green-500/10 to-amber-500/10 backdrop-blur-sm rounded-2xl p-8 border border-green-200">
              <h3 className="text-2xl font-bold text-green-800 mb-4">Ready to Transform Your Farming?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Join thousands of farmers who have increased their yields using our comprehensive farming resources.
              </p>
              <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                Get Started Today
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom animations to tailwind config */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

export default Home