import { CheckCircle, TrendingUp, Lightbulb, ArrowLeft } from 'lucide-react';

interface PredictionResultProps {
  crop: string;
  confidence: number;
  reasons: string[];
  onReset: () => void;
}

export default function PredictionResult({ crop, confidence, reasons, onReset }: PredictionResultProps) {
  const cropEmojis: { [key: string]: string } = {
    Rice: '🌾',
    Wheat: '🌾',
    Cotton: '🌱',
    Barley: '🌾',
    Millet: '🌾',
    Groundnut: '🥜',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onReset}
          className="mb-8 flex items-center space-x-2 text-green-600 hover:text-green-700 font-semibold transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Make Another Prediction</span>
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 transform animate-scale-in">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Prediction Complete!
            </h2>
            <p className="text-gray-600">
              Based on your land conditions, here's our recommendation
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 mb-8 border-2 border-green-200">
            <div className="text-center">
              <div className="text-6xl mb-4">{cropEmojis[crop] || '🌱'}</div>
              <h3 className="text-4xl font-bold text-gray-900 mb-4">{crop}</h3>
              <div className="flex items-center justify-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6 text-green-600" />
                <span className="text-2xl font-bold text-green-600">{confidence}%</span>
                <span className="text-gray-600">Confidence</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${confidence}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-gray-900 font-semibold text-lg mb-4">
              <Lightbulb className="h-6 w-6 text-yellow-500" />
              <span>Why this crop?</span>
            </div>
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 font-bold text-sm">{index + 1}</span>
                </div>
                <p className="text-gray-700 flex-1">{reason}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
            <h4 className="font-bold text-gray-900 mb-2">Next Steps:</h4>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Consult with local agricultural experts for variety selection</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Prepare soil according to crop requirements</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Plan irrigation and fertilization schedules</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
