function Service() {
  const services = [
    {
      icon: "📅",
      title: "Seasonal Farming Calendar",
      description: "Comprehensive month-by-month agricultural activities and crop schedules",
      features: [
        "Real-time seasonal guidance",
        "Region-specific crop calendars",
        "Monsoon tracking & predictions",
        "Festival-linked farming dates"
      ],
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: "🌾",
      title: "Crop Management System",
      description: "End-to-end crop lifecycle management from sowing to harvesting",
      features: [
        "Optimal sowing time alerts",
        "Crop rotation guidance",
        "Growth stage monitoring",
        "Harvesting best practices"
      ],
      color: "from-amber-500 to-orange-600"
    },
    {
      icon: "💧",
      title: "Smart Irrigation Guide",
      description: "Water management solutions for efficient farming practices",
      features: [
        "Soil moisture monitoring",
        "Drip irrigation scheduling",
        "Rainwater harvesting tips",
        "Water conservation techniques"
      ],
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: "🐛",
      title: "Pest & Disease Management",
      description: "Early detection and organic solutions for crop protection",
      features: [
        "Pest identification guide",
        "Organic pesticide recipes",
        "Disease prevention strategies",
        "Expert consultation access"
      ],
      color: "from-red-500 to-pink-600"
    },
    {
      icon: "🌱",
      title: "Soil Health Management",
      description: "Complete soil care and fertility management solutions",
      features: [
        "Soil testing recommendations",
        "Natural fertilizer recipes",
        "Compost making guidance",
        "Soil rejuvenation techniques"
      ],
      color: "from-brown-500 to-yellow-600"
    },
    {
      icon: "💰",
      title: "Market Intelligence",
      description: "Price trends and market insights for better crop decisions",
      features: [
        "Crop price predictions",
        "Market demand analysis",
        "Best selling timing",
        "Transportation guidance"
      ],
      color: "from-purple-500 to-indigo-600"
    },
    {
      icon: "📱",
      title: "Mobile Alerts & Reminders",
      description: "Timely notifications for critical farming activities",
      features: [
        "Weather alert system",
        "Spraying reminders",
        "Irrigation alerts",
        "Market price updates"
      ],
      color: "from-teal-500 to-green-600"
    },
    {
      icon: "👨‍🌾",
      title: "Expert Consultation",
      description: "Direct access to agricultural experts and scientists",
      features: [
        "Video call with agronomists",
        "Community Q&A forum",
        "Crop problem diagnosis",
        "Personalized farm visits"
      ],
      color: "from-gray-500 to-blue-600"
    }
  ];

  const premiumServices = [
    {
      icon: "🚜",
      title: "Farm Equipment Rental",
      description: "Access to modern farming equipment on rental basis",
      benefits: ["Tractor services", "Harvester booking", "Spraying equipment", "Affordable rates"]
    },
    {
      icon: "🏪",
      title: "Input Supply Network",
      description: "Quality seeds, fertilizers and farming inputs delivery",
      benefits: ["Certified seeds", "Organic fertilizers", "Home delivery", "Bulk discounts"]
    },
    {
      icon: "📊",
      title: "Farm Analytics Dashboard",
      description: "Advanced analytics for yield prediction and profit optimization",
      benefits: ["Yield forecasting", "Cost analysis", "Profit calculator", "Growth analytics"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-amber-50 to-blue-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black bg-gradient-to-r from-green-600 to-amber-500 bg-clip-text text-transparent mb-6">
            Our Agricultural Services 🌟
          </h1>
          <p className="text-xl text-gray-700 font-medium max-w-3xl mx-auto leading-relaxed">
            Comprehensive farming solutions designed to maximize your yield, minimize risks, 
            and make agriculture more profitable and sustainable.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Core Farming Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
              >
                {/* Service Header */}
                <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                  <div className="text-4xl mb-3">{service.icon}</div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                </div>
                
                {/* Service Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  <h4 className="font-semibold text-gray-800 mb-3 text-sm">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Services */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold text-center mb-4">🚀 Premium Services</h2>
            <p className="text-center text-purple-100 mb-8 text-lg">
              Advanced solutions for commercial farming and large-scale operations
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              {premiumServices.map((service, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="text-3xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-purple-100 mb-4 text-sm">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-white">
                        <span>✨</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Service Benefits */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Our Services Work?</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="font-bold text-gray-800 mb-2">Precision</h3>
              <p className="text-gray-600 text-sm">Data-driven recommendations for accurate farming</p>
            </div>
            <div>
              <div className="text-3xl mb-4">💸</div>
              <h3 className="font-bold text-gray-800 mb-2">Cost-Effective</h3>
              <p className="text-gray-600 text-sm">Save up to 30% on input costs with smart planning</p>
            </div>
            <div>
              <div className="text-3xl mb-4">🌍</div>
              <h3 className="font-bold text-gray-800 mb-2">Sustainable</h3>
              <p className="text-gray-600 text-sm">Environment-friendly practices for long-term success</p>
            </div>
            <div>
              <div className="text-3xl mb-4">📈</div>
              <h3 className="font-bold text-gray-800 mb-2">Profit Focused</h3>
              <p className="text-gray-600 text-sm">Increase yields and maximize your earnings</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Ready to Transform Your Farming?</h2>
            <p className="text-lg mb-6 opacity-90">
              Join thousands of successful farmers using our services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-all duration-300">
                Book Demo
              </button>
            </div>
            <p className="mt-4 text-sm opacity-80">No credit card required • 30-day free trial</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Service;