import React from 'react'

function Banner() {
  return (
    <div className="relative bg-gradient-to-br from-amber-400 via-green-500 to-emerald-600 overflow-hidden rounded-2xl mx-2 my-4 p-12 border border-amber-300 shadow-2xl">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-400/20 via-transparent to-transparent"></div>
      
      {/* Floating particles */}
      <div className="absolute top-8 left-10 w-3 h-3 bg-yellow-300 rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-16 w-2 h-2 bg-white rounded-full animate-bounce"></div>
      <div className="absolute top-16 right-20 w-4 h-4 bg-amber-200 rounded-full opacity-60 animate-ping"></div>

      {/* Enhanced leaf decorations with glow */}
      <div className="absolute top-4 left-4 text-white opacity-40 drop-shadow-lg">
        <svg className="w-16 h-16 transform rotate-45 filter drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
        </svg>
      </div>
      <div className="absolute bottom-4 right-4 text-amber-200 opacity-50 drop-shadow-lg">
        <svg className="w-20 h-20 transform -rotate-12 filter drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
        </svg>
      </div>
      
      {/* Main content with enhanced styling */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
          🌽 <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-yellow-200">
            Master Crop Rotation & Soil Health
          </span>
        </h1>
        <h2 className="text-xl lg:text-2xl text-white font-semibold text-center max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
          Increase yields by <span className="text-yellow-300 font-bold">30%</span> with our proven planting strategies.
        </h2>
        
        {/* CTA Button */}
        <div className="mt-8">
          <span className="bg-white text-green-700 px-8 py-3 rounded-xl font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 hover:bg-amber-100 border-2 border-amber-300">
            Discover How 
          </span>
        </div>
      </div>

      {/* Enhanced small leaf accents */}
      <div className="absolute top-8 right-12 text-yellow-200 opacity-60">
        <svg className="w-8 h-8 transform rotate-12 filter drop-shadow" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
        </svg>
      </div>
      <div className="absolute bottom-8 left-12 text-white opacity-50">
        <svg className="w-6 h-6 transform -rotate-45 filter drop-shadow" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.980-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
        </svg>
      </div>

      {/* Shine effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-shine"></div>
    </div>
  )
}

export default Banner