
function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-amber-50 to-blue-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black bg-gradient-to-r from-green-600 to-amber-500 bg-clip-text text-transparent mb-6">
            About FarmStack 🌱
          </h1>
          <p className="text-xl text-gray-700 font-medium max-w-3xl mx-auto leading-relaxed">
            Your trusted digital companion for modern farming - bridging traditional agricultural wisdom 
            with cutting-edge technology to empower farmers across India.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-green-100">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-2xl font-bold text-green-800 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              To democratize agricultural knowledge by providing accessible, accurate, and timely 
              farming guidance to every farmer in India. We believe that empowered farmers lead to 
              a prosperous nation.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-amber-100">
            <div className="text-4xl mb-4">🔭</div>
            <h2 className="text-2xl font-bold text-amber-800 mb-4">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              A future where every farming decision is informed by data-driven insights, 
              traditional knowledge, and real-time information, leading to sustainable 
              agriculture and food security for all.
            </p>
          </div>
        </div>

        {/* What We Offer */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-blue-100 mb-16">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">What We Offer 🌟</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl mb-4">📅</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Seasonal Calendar</h3>
              <p className="text-gray-600">
                Comprehensive monthly farming activities and crop schedules tailored to Indian agricultural cycles.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-4">🌦️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Weather Insights</h3>
              <p className="text-gray-600">
                Timely weather patterns and monsoon tracking to help plan farming activities effectively.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-4">🌾</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Crop Guidance</h3>
              <p className="text-gray-600">
                Detailed information on crop varieties, sowing techniques, and best practices for maximum yield.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-4">🐛</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Pest Management</h3>
              <p className="text-gray-600">
                Early warning systems and organic solutions for common pests and diseases.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-4">💧</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Irrigation Tips</h3>
              <p className="text-gray-600">
                Water management strategies and efficient irrigation practices for different crops.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-4">💰</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Market Trends</h3>
              <p className="text-gray-600">
                Insights on crop prices, market demands, and profitable farming opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Why Choose FarmStack? 🏆</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4">Traditional Wisdom + Modern Science</h3>
              <p className="leading-relaxed">
                We combine centuries-old farming practices with modern agricultural research to provide 
                the most effective and sustainable farming solutions.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4">Region-Specific Guidance</h3>
              <p className="leading-relaxed">
                Our platform understands India's diverse agro-climatic zones and provides customized 
                recommendations for different regions.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4">Farmer-First Approach</h3>
              <p className="leading-relaxed">
                Built with direct input from farming communities, ensuring our solutions address 
                real challenges faced by farmers daily.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4">Completely Free</h3>
              <p className="leading-relaxed">
                We believe knowledge should be accessible to all. Our platform remains free forever, 
                supporting farmers without any financial barriers.
              </p>
            </div>
          </div>
        </div>

        {/* Our Story */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-purple-100 mb-16">
          <h2 className="text-3xl font-bold text-center text-purple-800 mb-8">Our Story 📖</h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-lg leading-relaxed mb-6">
              FarmStack was born from a simple observation: while technology has transformed many 
              industries, Indian farmers often struggle to access timely, reliable agricultural information. 
              Founded in 2024 by a team of agronomists, software engineers, and farming enthusiasts, 
              we set out to bridge this digital divide.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              What started as a small project to digitize traditional farming calendars has evolved into 
              a comprehensive platform serving thousands of farmers across India. Our journey has been 
              guided by one principle - <strong>empower the hands that feed the nation</strong>.
            </p>
            <p className="text-lg leading-relaxed">
              Today, we continue to innovate, adding new features and expanding our reach to ensure 
              every farmer has the tools they need to succeed in modern agriculture.
            </p>
          </div>
        </div>

        {/* Team Commitment */}
        <div className="text-center bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Join Our Growing Community</h2>
          <p className="text-lg mb-6 opacity-90">
            Together, we're building a smarter, more sustainable future for Indian agriculture
          </p>
          <div className="flex justify-center space-x-4 text-2xl">
            <span>👨‍🌾</span>
            <span>👩‍🌾</span>
            <span>🌾</span>
            <span>🚜</span>
            <span>💻</span>
            <span>📱</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;