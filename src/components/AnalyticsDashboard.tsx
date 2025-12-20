import { BarChart3, TrendingUp, Activity, Leaf, Droplets, Sun, Wind } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function AnalyticsDashboard() {
  const { user, loading } = useAuth();
  const [stats, setStats] = useState({
    totalPredictions: 0,
    topCrop: 'Loading...',
    avgConfidence: 0,
    cropDistribution: {} as { [key: string]: number },
  });
  const [displayedStats, setDisplayedStats] = useState({
    totalPredictions: 0,
    avgConfidence: 0,
  });

  useEffect(() => {
    if (!loading && user) {
      fetchStats();
    } else if (!loading && !user) {
      setStats({
        totalPredictions: 0,
        topCrop: 'N/A',
        avgConfidence: 0,
        cropDistribution: {},
      });
    }
  }, [loading, user]);

  useEffect(() => {
    if (stats.totalPredictions > 0) {
      let predictionsCount = 0;
      let confidenceCount = 0;
      const interval = setInterval(() => {
        if (predictionsCount < stats.totalPredictions) {
          predictionsCount += Math.ceil(stats.totalPredictions / 30);
          setDisplayedStats(prev => ({
            ...prev,
            totalPredictions: Math.min(predictionsCount, stats.totalPredictions),
          }));
        }
        if (confidenceCount < stats.avgConfidence) {
          confidenceCount += Math.ceil(stats.avgConfidence / 30);
          setDisplayedStats(prev => ({
            ...prev,
            avgConfidence: Math.min(confidenceCount, stats.avgConfidence),
          }));
        }
      }, 30);
      return () => clearInterval(interval);
    }
  }, [stats]);

  const fetchStats = async () => {
    try {
      const { data, error } = await supabase
        .from('crop_predictions')
        .select('predicted_crop, confidence_score')
        .eq('user_id', user?.id);

      if (error) throw error;

      if (data && data.length > 0) {
        const totalPredictions = data.length;
        const avgConfidence = data.reduce((sum, item) => sum + item.confidence_score, 0) / totalPredictions;

        const cropCounts: { [key: string]: number } = {};
        data.forEach(item => {
          cropCounts[item.predicted_crop] = (cropCounts[item.predicted_crop] || 0) + 1;
        });

        const topCrop = Object.entries(cropCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

        setStats({
          totalPredictions,
          topCrop,
          avgConfidence: Math.round(avgConfidence),
          cropDistribution: cropCounts,
        });
        setDisplayedStats({
          totalPredictions,
          avgConfidence: Math.round(avgConfidence),
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const cropData = Object.entries(stats.cropDistribution).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maxCount = Math.max(...Object.values(stats.cropDistribution), 1);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Please sign in to view your analytics</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Your Agricultural Analytics
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Real-time insights and your crop prediction analytics
          </p>
          <p className="text-gray-600 max-w-3xl mx-auto">
            View detailed analytics about your crop predictions and recommendations based on your farm's specific conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 animate-stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-4 rounded-xl group-hover:scale-110 transition-transform animate-pulse-gentle">
                <BarChart3 className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 font-semibold mb-2">Total Predictions</p>
            <p className="text-4xl font-bold text-gray-900 mb-4">{displayedStats.totalPredictions}</p>
            <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000" style={{ width: '100%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-3">Growing trend in agricultural adoption across regions</p>
          </div>

          <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 animate-stat-card animation-delay-150">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-4 rounded-xl group-hover:scale-110 transition-transform animate-pulse-gentle animation-delay-200">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 font-semibold mb-2">Most Recommended</p>
            <p className="text-4xl font-bold text-gray-900 mb-4">{stats.topCrop}</p>
            <div className="h-2 bg-green-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full transition-all duration-1000" style={{ width: '100%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-3">Optimal choice based on climate & soil conditions</p>
          </div>

          <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 animate-stat-card animation-delay-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-100 p-4 rounded-xl group-hover:scale-110 transition-transform animate-pulse-gentle animation-delay-400">
                <Activity className="h-8 w-8 text-orange-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 font-semibold mb-2">Avg Confidence Score</p>
            <p className="text-4xl font-bold text-gray-900 mb-4">{displayedStats.avgConfidence}%</p>
            <div className="h-2 bg-orange-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all duration-1000" style={{ width: `${displayedStats.avgConfidence}%` }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-3">High accuracy prediction system in action</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Crop Distribution Analysis</h3>
              <div className="space-y-4">
                {cropData.map(([crop, count], index) => (
                  <div key={crop} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {index + 1}
                        </div>
                        <span className="font-semibold text-gray-900">{crop}</span>
                      </div>
                      <span className="text-sm font-bold text-green-600">{count} predictions</span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-400 to-emerald-600 rounded-full transition-all duration-700 group-hover:shadow-lg"
                        style={{ width: `${(count / maxCount) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg p-8 text-white hover:shadow-xl transform hover:-translate-y-1 transition-all">
            <h4 className="text-xl font-bold mb-4 flex items-center space-x-2">
              <Leaf className="h-6 w-6" />
              <span>Quick Stats</span>
            </h4>
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <p className="text-sm text-white/80 mb-1">Crop Varieties</p>
                <p className="text-3xl font-bold">{Object.keys(stats.cropDistribution).length}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <p className="text-sm text-white/80 mb-1">Success Rate</p>
                <p className="text-3xl font-bold">92%</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <p className="text-sm text-white/80 mb-1">Active Regions</p>
                <p className="text-3xl font-bold">24+</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 hover:shadow-xl transition-shadow">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Interactive Power BI Dashboard</h3>
          <p className="text-gray-600 mb-6">
            Access comprehensive agricultural data visualization with real-time crop analytics and market trends.
          </p>

          <div className="relative w-full bg-gray-100 rounded-2xl overflow-hidden border-4 border-gray-200" style={{ paddingBottom: '56.25%' }}>
            <iframe
              title="Agricultural Analytics Dashboard"
              width="100%"
              height="600"
              src="https://app.powerbi.com/view?r=eyJrIjoiNzY0NzBkMmItYjNhMS00NGM2LWFiODEtYzcxMjExNzllZjcwIiwidCI6IjIyMmIwNjU0LWU0NDItNDJjZS1iMWViLTk3Y2FhZTQ2ODcyNSJ9"
              className="absolute top-0 left-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 h-64">
            <img
              src="https://images.pexels.com/photos/2325/nature-water-drop-liquid.jpg?auto=compress&cs=tinysrgb&w=600"
              alt="Agriculture"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Soil Moisture Tracking</h4>
                <p className="text-white/80 text-sm">Monitor humidity and rainfall patterns</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 h-64">
            <img
              src="https://images.pexels.com/photos/221447/pexels-photo-221447.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Climate"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Climate Intelligence</h4>
                <p className="text-white/80 text-sm">Real-time temperature and weather data</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Droplets className="h-6 w-6 text-blue-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Rainfall</h4>
            <p className="text-3xl font-bold text-blue-600 mb-2">850</p>
            <p className="text-xs text-gray-600">mm/year average</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="bg-orange-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Sun className="h-6 w-6 text-orange-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Temperature</h4>
            <p className="text-3xl font-bold text-orange-600 mb-2">26°C</p>
            <p className="text-xs text-gray-600">optimal growing range</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="bg-teal-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Leaf className="h-6 w-6 text-teal-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">pH Level</h4>
            <p className="text-3xl font-bold text-teal-600 mb-2">6.8</p>
            <p className="text-xs text-gray-600">ideal soil condition</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Wind className="h-6 w-6 text-green-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Humidity</h4>
            <p className="text-3xl font-bold text-green-600 mb-2">68%</p>
            <p className="text-xs text-gray-600">average moisture</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes stat-card {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-stat-card {
          animation: stat-card 0.6s ease-out forwards;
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
        @keyframes pulse-gentle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        .animate-pulse-gentle {
          animation: pulse-gentle 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
