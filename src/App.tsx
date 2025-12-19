import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import CropPredictor from './components/CropPredictor';
import PredictionResult from './components/PredictionResult';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ContactUs from './components/ContactUs';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Footer from './components/Footer';

interface PredictionResult {
  crop: string;
  confidence: number;
  reasons: string[];
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    setPredictionResult(null);
  };

  const handlePredictionComplete = (result: PredictionResult) => {
    setPredictionResult(result);
  };

  const handleResetPrediction = () => {
    setPredictionResult(null);
    setActiveSection('predict');
  };

  const handleAuthSuccess = () => {
    setActiveSection('home');
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navigation onNavigate={handleNavigate} activeSection={activeSection} />

        <div className="pt-16 flex-1">
          {activeSection === 'home' && <Hero onGetStarted={() => handleNavigate('predict')} />}

          {activeSection === 'predict' && !predictionResult && (
            <CropPredictor onPredictionComplete={handlePredictionComplete} />
          )}

          {activeSection === 'predict' && predictionResult && (
            <PredictionResult
              crop={predictionResult.crop}
              confidence={predictionResult.confidence}
              reasons={predictionResult.reasons}
              onReset={handleResetPrediction}
            />
          )}

          {activeSection === 'analytics' && <AnalyticsDashboard />}

          {activeSection === 'contact' && <ContactUs />}

          {activeSection === 'signin' && (
            <SignIn
              onSuccess={handleAuthSuccess}
              onSwitchToSignUp={() => handleNavigate('signup')}
            />
          )}

          {activeSection === 'signup' && (
            <SignUp
              onSuccess={handleAuthSuccess}
              onSwitchToSignIn={() => handleNavigate('signin')}
            />
          )}
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
