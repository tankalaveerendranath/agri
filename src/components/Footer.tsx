import { Sprout, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'Crop Predictor', href: '#' },
    { label: 'Analytics', href: '#' },
    { label: 'About Us', href: '#' },
  ];

  const cropGuides = [
    { name: 'Rice Farming Guide', icon: '🌾' },
    { name: 'Wheat Cultivation', icon: '🌾' },
    { name: 'Cotton Care Tips', icon: '🌱' },
    { name: 'Soil Testing', icon: '🥬' },
  ];

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'contact@agripredict.com' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
    { icon: MapPin, label: 'Address', value: '123 Agricultural Ave, Farm City' },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Sprout className="h-8 w-8 text-green-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                AgriPredict
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Empowering farmers with AI-powered crop prediction technology for sustainable agriculture.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="bg-green-600 hover:bg-green-500 p-2 rounded-full transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-green-400">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-green-400 transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-green-400">Resources</h3>
            <ul className="space-y-3">
              {cropGuides.map((guide) => (
                <li key={guide.name}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-green-400 transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <span>{guide.icon}</span>
                    <span>{guide.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-green-400">Contact Us</h3>
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start space-x-3 text-sm">
                  <info.icon className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-400 text-xs">{info.label}</p>
                    <p className="text-gray-300">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-green-400">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get weekly farming tips and crop predictions.
            </p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:border-green-400 focus:ring-2 focus:ring-green-400/20 outline-none transition-all duration-300"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-semibold hover:from-green-500 hover:to-emerald-500 transition-all duration-300 text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 pb-12 border-b border-gray-700">
          <div className="bg-gradient-to-br from-green-900 to-green-800 p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 animate-feature-card">
            <div className="text-2xl mb-2 animate-float">📊</div>
            <h4 className="font-bold text-white mb-1">Real-Time Analytics</h4>
            <p className="text-xs text-gray-300">Access live crop data and market trends from 200+ weather stations</p>
          </div>

          <div className="bg-gradient-to-br from-green-900 to-green-800 p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 animate-feature-card animation-delay-150">
            <div className="text-2xl mb-2 animate-float animation-delay-200">🤖</div>
            <h4 className="font-bold text-white mb-1">AI-Powered Predictions</h4>
            <p className="text-xs text-gray-300">Machine learning models trained on 20+ years of agricultural data</p>
          </div>

          <div className="bg-gradient-to-br from-green-900 to-green-800 p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 animate-feature-card animation-delay-300">
            <div className="text-2xl mb-2 animate-float animation-delay-400">🌍</div>
            <h4 className="font-bold text-white mb-1">Global Coverage</h4>
            <p className="text-xs text-gray-300">Supporting farmers in 100+ countries across all climates</p>
          </div>

          <div className="bg-gradient-to-br from-green-900 to-green-800 p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 animate-feature-card animation-delay-450">
            <div className="text-2xl mb-2 animate-float animation-delay-600">🎓</div>
            <h4 className="font-bold text-white mb-1">Expert Support</h4>
            <p className="text-xs text-gray-300">Agricultural scientists and farming experts available 24/7</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-gray-700">
          <div>
            <h4 className="font-bold text-green-400 mb-3">Why AgriPredict?</h4>
            <ul className="text-sm text-gray-300 space-y-2">
              <li className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span>Increase crop yield by up to 40%</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span>Reduce farming costs significantly</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-400">✓</span>
                <span>Make data-driven decisions</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-green-400 mb-3">Privacy & Security</h4>
            <ul className="text-sm text-gray-300 space-y-2">
              <li className="flex items-start space-x-2">
                <span className="text-green-400">🔒</span>
                <span>Bank-level data encryption</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-400">🔒</span>
                <span>GDPR compliant</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-400">🔒</span>
                <span>Your data is your own</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-green-400 mb-3">Supported Crops</h4>
            <div className="text-sm text-gray-300 space-y-2">
              <p>Rice, Wheat, Cotton, Barley, Millet,</p>
              <p>Groundnut, Maize, Soybean, Chickpea,</p>
              <p>Sorghum, and 50+ more varieties</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {currentYear} AgriPredict. All rights reserved. | Empowering farmers worldwide.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>

      <style>{`
        footer a {
          transition: color 0.3s ease;
        }
        @keyframes feature-card {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-feature-card {
          animation: feature-card 0.6s ease-out forwards;
          opacity: 0;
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
        .animation-delay-450 {
          animation-delay: 450ms;
        }
        .animation-delay-600 {
          animation-delay: 600ms;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
}
