import { Sparkles, TrendingUp, Leaf, CloudRain } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <div className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white p-4 rounded-2xl shadow-lg">
              <Leaf className="h-16 w-16 text-green-600" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 animate-fade-in">
            Smart Agriculture
            <span className="block bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Powered by AI
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Predict the best crops for your land using advanced machine learning and real-time analytics
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={onGetStarted}
              className="group px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Get Started</span>
              <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
            </button>
            <button
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-green-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Learn More
            </button>
          </div>

          <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-slide-up">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-gentle">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Predictions</h3>
              <p className="text-gray-600 mb-4">
                Advanced algorithms analyze soil, climate, and environmental data to recommend optimal crops
              </p>
              <p className="text-sm text-green-600 font-semibold">Uses 50+ crop databases and climate models</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-slide-up animation-delay-150">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-gentle animation-delay-200">
                <CloudRain className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Real-Time Data</h3>
              <p className="text-gray-600 mb-4">
                Access live weather patterns, rainfall data, and climate trends for accurate predictions
              </p>
              <p className="text-sm text-emerald-600 font-semibold">Updates every 15 minutes from global stations</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-slide-up animation-delay-300">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-gentle animation-delay-400">
                <Sparkles className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Detailed Analytics</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive dashboards with insights into crop trends, yields, and market conditions
              </p>
              <p className="text-sm text-teal-600 font-semibold">Track historical data and future forecasts</p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mb-20">
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-3xl p-8 md:p-12 border-2 border-green-200 animate-fade-in-delay">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                Why Choose AgriPredict?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-green-600 text-white animate-bounce-slow">
                      <Leaf className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Sustainable Farming</h4>
                    <p className="text-gray-700">
                      Reduce water usage and chemical inputs by 30-50% with optimized crop selection based on your land's unique characteristics
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-600 text-white animate-bounce-slow animation-delay-200">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Maximize Yields</h4>
                    <p className="text-gray-700">
                      Increase crop productivity by 25-40% through data-driven recommendations tailored to your specific region
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-teal-600 text-white animate-bounce-slow animation-delay-400">
                      <CloudRain className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Weather Intelligence</h4>
                    <p className="text-gray-700">
                      Stay ahead of climate challenges with predictive alerts for frost, drought, flooding, and seasonal changes
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-lime-600 text-white animate-bounce-slow animation-delay-600">
                      <Sparkles className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Cost Reduction</h4>
                    <p className="text-gray-700">
                      Save money on seeds, fertilizers, and pesticides by eliminating wasteful spending on unsuitable crops
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto mb-20">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Transforming Agriculture with Technology
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300 h-80">
                <img
                  src="https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Modern agriculture technology"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-8">
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2">Precision Farming</h4>
                    <p className="text-white/90">
                      Leverage cutting-edge technology to maximize yield and minimize waste through data-driven insights
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300 h-80">
                <img
                  src="https://images.pexels.com/photos/589367/pexels-photo-589367.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Sustainable farming practices"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-8">
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2">Sustainable Growth</h4>
                    <p className="text-white/90">
                      Build a sustainable future with eco-friendly farming practices backed by AI recommendations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">50+</div>
                  <p className="text-gray-600">Crop Varieties Supported</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
                  <p className="text-gray-600">Prediction Accuracy</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">10K+</div>
                  <p className="text-gray-600">Farmers Worldwide</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <img
                  src="https://images.pexels.com/photos/442750/pexels-photo-442750.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Rice farming"
                  className="w-full h-32 object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
                <img
                  src="https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Wheat field"
                  className="w-full h-32 object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
                <img
                  src="https://images.pexels.com/photos/583838/pexels-photo-583838.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Cotton plant"
                  className="w-full h-32 object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
                <img
                  src="https://images.pexels.com/photos/2252618/pexels-photo-2252618.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Corn field"
                  className="w-full h-32 object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }
        .animation-delay-150 {
          animation-delay: 150ms;
        }
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        .animation-delay-300 {
          animation-delay: 300ms;
        }
        .animation-delay-400 {
          animation-delay: 400ms;
        }
        .animation-delay-600 {
          animation-delay: 600ms;
        }
        @keyframes pulse-gentle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        .animate-pulse-gentle {
          animation: pulse-gentle 3s ease-in-out infinite;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        @keyframes fade-in-delay {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-delay {
          animation: fade-in-delay 1s ease-out 0.3s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
