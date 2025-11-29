import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AnalysisResultCard } from './components/AnalysisResultCard';
import { Dashboard } from './components/Dashboard';
import { View, AnalysisResult, HistoryItem } from './types';
import { checkMisinformation } from './services/geminiService';
import { Search, AlertTriangle, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('truthshield_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleCheck = async () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await checkMisinformation(inputText);
      setResult(data);
      
      const newHistoryItem: HistoryItem = {
        ...data,
        id: crypto.randomUUID(),
        text: inputText,
        timestamp: Date.now()
      };
      
      const updatedHistory = [newHistoryItem, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('truthshield_history', JSON.stringify(updatedHistory));
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-200">
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === View.HOME ? (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                Verify News with <span className="text-brand-600 dark:text-brand-500">AI Precision</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Paste any article snippet, claim, or social media post below. Our advanced AI will analyze facts, detect logical fallacies, and provide verified sources.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-2 mb-8 transition-shadow hover:shadow-2xl">
              <div className="relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste text here to verify (e.g., 'Scientists discovered a new planet made of cheese...')"
                  className="w-full h-40 p-6 text-lg rounded-xl bg-transparent border-none focus:ring-0 focus:outline-none text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none"
                />
                <div className="absolute bottom-4 right-4 flex items-center space-x-3">
                  <span className="text-xs text-gray-400">
                    {inputText.length} chars
                  </span>
                  <button
                    onClick={handleCheck}
                    disabled={loading || !inputText.trim()}
                    className={`flex items-center px-6 py-3 rounded-xl text-white font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg
                      ${loading || !inputText.trim() 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400'
                      }`}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Search className="w-5 h-5 mr-2" />
                        Verify Authenticity
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6 flex items-start animate-fade-in">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mr-3 mt-0.5" />
                <p className="text-red-700 dark:text-red-300">{error}</p>
              </div>
            )}

            {result && <AnalysisResultCard result={result} loading={loading} />}
            
            {!result && !loading && (
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                 <FeatureIcon 
                   icon={<Search className="w-6 h-6" />}
                   title="Instant Analysis"
                   description="Get results in seconds using Google's Gemini Flash model."
                 />
                 <FeatureIcon 
                   icon={<AlertTriangle className="w-6 h-6" />}
                   title="Fallacy Detection"
                   description="Identifies logical inconsistencies and emotional manipulation."
                 />
                 <FeatureIcon 
                   icon={<Loader2 className="w-6 h-6" />}
                   title="Source Verification"
                   description="Cross-references claims with known reliable databases."
                 />
               </div>
            )}
          </div>
        ) : (
          <Dashboard history={history} />
        )}
      </main>
    </div>
  );
};

const FeatureIcon = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="text-center p-6 rounded-xl bg-gray-50 dark:bg-gray-800/50">
    <div className="w-12 h-12 mx-auto bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-full flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
    <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
  </div>
);

export default App;
