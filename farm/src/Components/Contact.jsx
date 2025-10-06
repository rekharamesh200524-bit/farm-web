import React from 'react'
function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full mb-6 shadow-lg">
            <span className="text-4xl text-white">🌿</span>
          </div>
          <h1 className="text-5xl font-bold text-green-800 mb-4">Agricultural Guidance & Support</h1>
          <p className="text-xl text-green-600 max-w-3xl mx-auto">
            Get expert guidance, connect with agricultural officers, and access resources for successful farming
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-12">
          
          {/* Agricultural Officers */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mr-4">
                <span className="text-2xl text-green-600">👨‍🌾</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-green-800">Agricultural Officers</h2>
                <p className="text-green-600">Government experts</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-green-600">📞</span>
                </div>
                <div>
                  <h3 className="font-semibold text-green-800">Toll-Free Helpline</h3>
                  <p className="text-green-600 text-sm">1800-180-1551</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-green-600">🏢</span>
                </div>
                <div>
                  <h3 className="font-semibold text-green-800">District Office</h3>
                  <p className="text-green-600 text-sm">044-23456789</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-green-600">📧</span>
                </div>
                <div>
                  <h3 className="font-semibold text-green-800">Email Support</h3>
                  <p className="text-green-600 text-sm">agri-tn@gov.in</p>
                </div>
              </div>
            </div>
          </div>

          {/* Krishi Vigyan Kendra */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-amber-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mr-4">
                <span className="text-2xl text-amber-600">🔬</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-amber-800">Krishi Vigyan Kendra</h2>
                <p className="text-amber-600">Science & technology support</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-amber-600">📍</span>
                </div>
                <div>
                  <h3 className="font-semibold text-amber-800">Nearest KVK</h3>
                  <p className="text-amber-600 text-sm">Find your local center</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-amber-600">🎓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-amber-800">Training Programs</h3>
                  <p className="text-amber-600 text-sm">Free farmer training</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-amber-600">🔍</span>
                </div>
                <div>
                  <h3 className="font-semibold text-amber-800">Soil Testing</h3>
                  <p className="text-amber-600 text-sm">Free analysis services</p>
                </div>
              </div>
            </div>
          </div>

          {/* Expert Consultation */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-blue-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mr-4">
                <span className="text-2xl text-blue-600">👨‍🔬</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-blue-800">Expert Consultation</h2>
                <p className="text-blue-600">Specialized guidance</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-blue-600">🌾</span>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-800">Crop Specialists</h3>
                  <p className="text-blue-600 text-sm">Crop-specific advice</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-blue-600">🐛</span>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-800">Pest Management</h3>
                  <p className="text-blue-600 text-sm">IPM experts</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <span className="text-blue-600">💧</span>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-800">Irrigation Experts</h3>
                  <p className="text-blue-600 text-sm">Water management</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Support Section */}
        <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-3xl shadow-2xl p-8 mb-12 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-6">
                <span className="text-3xl">🚨</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Emergency Crop Support</h2>
                <p className="text-orange-100 text-lg">24/7 assistance for crop diseases, pest outbreaks, and natural disasters</p>
              </div>
            </div>
            <button className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-orange-50 transition-colors shadow-lg">
              🚑 Emergency Help
            </button>
          </div>
        </div>

        {/* Resource Centers */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          
          {/* Digital Resources */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-purple-200">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mr-4">
                <span className="text-2xl text-purple-600">📱</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-purple-800">Digital Resources</h2>
                <p className="text-purple-600">Mobile apps & online tools</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: "📲", name: "mKisan Portal", desc: "SMS advisory service" },
                { icon: "🌦️", name: "Weather Alerts", desc: "Real-time updates" },
                { icon: "💰", name: "Subsidy Info", desc: "Government schemes" },
                { icon: "📊", name: "Market Prices", desc: "Daily price updates" }
              ].map((app, index) => (
                <div key={index} className="flex items-center p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm group-hover:shadow-md transition-shadow">
                    <span className="text-purple-600">{app.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-purple-800">{app.name}</h3>
                    <p className="text-purple-600 text-sm">{app.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community Support */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-teal-200">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mr-4">
                <span className="text-2xl text-teal-600">👥</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-teal-800">Community Support</h2>
                <p className="text-teal-600">Farmer groups & cooperatives</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: "🤝", name: "Farmer Groups", desc: "Local community support" },
                { icon: "🏘️", name: "FPOs", desc: "Farmer Producer Organizations" },
                { icon: "💬", name: "Discussion Forums", desc: "Online communities" },
                { icon: "📢", name: "Workshops", desc: "Monthly meetings" }
              ].map((community, index) => (
                <div key={index} className="flex items-center p-4 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm group-hover:shadow-md transition-shadow">
                    <span className="text-teal-600">{community.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-teal-800">{community.name}</h3>
                    <p className="text-teal-600 text-sm">{community.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Contact Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-green-200">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-2">Get Immediate Assistance</h2>
            <p className="text-green-600 text-lg">Fill this form and our agricultural expert will contact you within 24 hours</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-green-800 font-semibold mb-2">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-green-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 placeholder-green-400"
                />
              </div>
              <div>
                <label className="block text-green-800 font-semibold mb-2">Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="Enter your mobile number"
                  className="w-full px-4 py-3 border border-green-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 placeholder-green-400"
                />
              </div>
              <div>
                <label className="block text-green-800 font-semibold mb-2">District</label>
                <select className="w-full px-4 py-3 border border-green-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 text-green-800">
                  <option>Select your district</option>
                  <option>Chennai</option>
                  <option>Coimbatore</option>
                  <option>Madurai</option>
                  <option>Trichy</option>
                  <option>Salem</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-green-800 font-semibold mb-2">Crop Type</label>
                <select className="w-full px-4 py-3 border border-green-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 text-green-800">
                  <option>Select your crop</option>
                  <option>Paddy</option>
                  <option>Millets</option>
                  <option>Pulses</option>
                  <option>Vegetables</option>
                  <option>Fruits</option>
                </select>
              </div>
              <div>
                <label className="block text-green-800 font-semibold mb-2">Issue Type</label>
                <select className="w-full px-4 py-3 border border-green-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 text-green-800">
                  <option>Select issue type</option>
                  <option>Pest/Disease</option>
                  <option>Irrigation</option>
                  <option>Soil Health</option>
                  <option>Market Information</option>
                  <option>Government Schemes</option>
                </select>
              </div>
              <div>
                <label className="block text-green-800 font-semibold mb-2">Description</label>
                <textarea 
                  placeholder="Describe your issue in detail..."
                  rows="3"
                  className="w-full px-4 py-3 border border-green-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 placeholder-green-400 resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              🌟 Submit Request for Help
            </button>
          </div>
        </div>

        {/* Footer Contact Info */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-8 bg-white rounded-2xl px-8 py-4 shadow-lg">
            <div className="flex items-center">
              <span className="text-2xl mr-3">📞</span>
              <div>
                <div className="text-green-800 font-semibold">24/7 Helpline</div>
                <div className="text-green-600">1800-180-1551</div>
              </div>
            </div>
            <div className="h-8 w-px bg-green-200"></div>
            <div className="flex items-center">
              <span className="text-2xl mr-3">📧</span>
              <div>
                <div className="text-green-800 font-semibold">Email</div>
                <div className="text-green-600">support@agritn.in</div>
              </div>
            </div>
            <div className="h-8 w-px bg-green-200"></div>
            <div className="flex items-center">
              <span className="text-2xl mr-3">🕒</span>
              <div>
                <div className="text-green-800 font-semibold">Working Hours</div>
                <div className="text-green-600">6 AM - 10 PM</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Contact