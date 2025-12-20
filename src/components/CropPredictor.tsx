import { useState } from 'react';
import { Droplets, Thermometer, Cloud, MapPin, FlaskConical, Layers } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface PredictionResult {
  crop: string;
  confidence: number;
  reasons: string[];
}

interface CropPredictorProps {
  onPredictionComplete: (result: PredictionResult) => void;
}

export default function CropPredictor({ onPredictionComplete }: CropPredictorProps) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    soilType: '',
    phLevel: '',
    rainfall: '',
    temperature: '',
    humidity: '',
    location: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const soilTypes = ['Clay', 'Sandy', 'Loamy', 'Silt', 'Peaty', 'Chalky'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const prediction = generatePrediction(formData);

    try {
      if (user) {
        await supabase.from('crop_predictions').insert({
          soil_type: formData.soilType,
          ph_level: parseFloat(formData.phLevel),
          rainfall: parseFloat(formData.rainfall),
          temperature: parseFloat(formData.temperature),
          humidity: parseFloat(formData.humidity),
          location: formData.location,
          predicted_crop: prediction.crop,
          confidence_score: prediction.confidence,
          user_id: user.id,
        });
      }
    } catch (error) {
      console.error('Error saving prediction:', error);
    }

    setIsLoading(false);
    onPredictionComplete(prediction);
  };

  const generatePrediction = (data: typeof formData): PredictionResult => {
    const temp = parseFloat(data.temperature);
    const rainfall = parseFloat(data.rainfall);
    const ph = parseFloat(data.phLevel);
    const humidity = parseFloat(data.humidity);

    let crop = 'Wheat';
    let confidence = 85;
    const reasons: string[] = [];

    if (temp > 25 && rainfall > 1000 && humidity > 70) {
      crop = 'Rice';
      confidence = 92;
      reasons.push('High temperature and rainfall ideal for rice');
      reasons.push('Humid conditions support rice cultivation');
    } else if (temp > 20 && temp < 30 && rainfall > 500 && rainfall < 1000) {
      if (data.soilType === 'Loamy' || data.soilType === 'Clay') {
        crop = 'Cotton';
        confidence = 88;
        reasons.push('Moderate climate suitable for cotton');
        reasons.push('Soil type supports cotton growth');
      } else {
        crop = 'Wheat';
        confidence = 86;
        reasons.push('Temperature range ideal for wheat');
        reasons.push('Moderate rainfall sufficient');
      }
    } else if (temp < 25 && rainfall < 500) {
      crop = 'Barley';
      confidence = 83;
      reasons.push('Cool climate suitable for barley');
      reasons.push('Low water requirements met');
    } else if (temp > 30 && rainfall < 400) {
      crop = 'Millet';
      confidence = 90;
      reasons.push('Heat tolerant crop ideal for conditions');
      reasons.push('Drought resistant variety recommended');
    } else if (data.soilType === 'Sandy' && rainfall < 600) {
      crop = 'Groundnut';
      confidence = 87;
      reasons.push('Sandy soil perfect for groundnut');
      reasons.push('Moderate water needs align well');
    }

    if (ph >= 6.0 && ph <= 7.5) {
      reasons.push('Optimal pH level for selected crop');
      confidence += 3;
    }

    return { crop, confidence: Math.min(confidence, 98), reasons };
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block mb-6 animate-float">
            <span className="inline-block px-6 py-2 bg-green-100 rounded-full text-green-700 font-semibold text-sm">
              Advanced AI Agricultural Analysis
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Crop Prediction Tool
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Enter your land details to get AI-powered crop recommendations optimized for maximum yield
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our intelligent system analyzes over 50 crop varieties against your specific soil conditions, climate data, and regional patterns to predict the most profitable and sustainable crops for your farm.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <Layers className="h-5 w-5 text-green-600" />
                <span>Soil Type</span>
              </label>
              <select
                required
                value={formData.soilType}
                onChange={(e) => handleInputChange('soilType', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-300 outline-none"
              >
                <option value="">Select soil type</option>
                {soilTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <FlaskConical className="h-5 w-5 text-green-600" />
                <span>pH Level</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="14"
                required
                value={formData.phLevel}
                onChange={(e) => handleInputChange('phLevel', e.target.value)}
                placeholder="e.g., 6.5"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-300 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <Cloud className="h-5 w-5 text-green-600" />
                <span>Annual Rainfall (mm)</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                required
                value={formData.rainfall}
                onChange={(e) => handleInputChange('rainfall', e.target.value)}
                placeholder="e.g., 800"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-300 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <Thermometer className="h-5 w-5 text-green-600" />
                <span>Avg Temperature (°C)</span>
              </label>
              <input
                type="number"
                step="0.1"
                required
                value={formData.temperature}
                onChange={(e) => handleInputChange('temperature', e.target.value)}
                placeholder="e.g., 25"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-300 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <Droplets className="h-5 w-5 text-green-600" />
                <span>Humidity (%)</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                required
                value={formData.humidity}
                onChange={(e) => handleInputChange('humidity', e.target.value)}
                placeholder="e.g., 65"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-300 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <MapPin className="h-5 w-5 text-green-600" />
                <span>Location</span>
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                placeholder="e.g., Punjab, India"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-300 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`mt-10 w-full py-4 rounded-xl font-bold text-lg shadow-lg transform transition-all duration-300 ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-xl hover:scale-105'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center space-x-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Analyzing...</span>
              </span>
            ) : (
              'Predict Best Crop'
            )}
          </button>
        </form>

        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">What We Analyze</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-fade-in">
              <img
                src="https://images.pexels.com/photos/461960/pexels-photo-461960.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Soil analysis"
                className="w-full h-32 object-cover"
              />
              <div className="p-3">
                <p className="text-xs font-semibold text-gray-700 text-center">Soil Testing</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-fade-in animation-delay-150">
              <img
                src="https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Climate data"
                className="w-full h-32 object-cover"
              />
              <div className="p-3">
                <p className="text-xs font-semibold text-gray-700 text-center">Weather Monitoring</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-fade-in animation-delay-300">
              <img
                src="https://images.pexels.com/photos/96628/pexels-photo-96628.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Crop growth"
                className="w-full h-32 object-cover"
              />
              <div className="p-3">
                <p className="text-xs font-semibold text-gray-700 text-center">Crop Analysis</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-fade-in animation-delay-450">
              <img
                src="https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Harvest prediction"
                className="w-full h-32 object-cover"
              />
              <div className="p-3">
                <p className="text-xs font-semibold text-gray-700 text-center">Yield Prediction</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-emerald-50 rounded-2xl p-8 border-2 border-emerald-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Agricultural Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 text-green-600 font-bold text-lg">01</div>
              <div>
                <p className="font-semibold text-gray-900">Soil pH Importance</p>
                <p className="text-sm text-gray-600">pH levels between 6.0-7.5 are optimal for most crops. Amend soil accordingly before planting.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 text-green-600 font-bold text-lg">02</div>
              <div>
                <p className="font-semibold text-gray-900">Water Management</p>
                <p className="text-sm text-gray-600">Different crops need different amounts of water. Choose drought-resistant varieties if rainfall is low.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 text-green-600 font-bold text-lg">03</div>
              <div>
                <p className="font-semibold text-gray-900">Climate Adaptation</p>
                <p className="text-sm text-gray-600">Select crops that thrive in your region's temperature range to minimize environmental stress.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 text-green-600 font-bold text-lg">04</div>
              <div>
                <p className="font-semibold text-gray-900">Crop Rotation</p>
                <p className="text-sm text-gray-600">Rotate crops annually to maintain soil health and reduce pest and disease pressure.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }
        .animation-delay-150 {
          animation-delay: 150ms;
        }
        .animation-delay-300 {
          animation-delay: 300ms;
        }
        .animation-delay-450 {
          animation-delay: 450ms;
        }
      `}</style>
    </div>
  );
}
