import React from 'react';
import { AnalysisResult, Classification } from '../types';
import { CheckCircle, XCircle, AlertCircle, HelpCircle, ExternalLink, BarChart2 } from 'lucide-react';

interface AnalysisResultCardProps {
  result: AnalysisResult;
  loading?: boolean;
}

export const AnalysisResultCard: React.FC<AnalysisResultCardProps> = ({ result, loading }) => {
  if (loading) return null;

  const getStatusColor = (status: Classification) => {
    switch (status) {
      case Classification.TRUE: return 'text-green-600 bg-green-50 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800';
      case Classification.FALSE: return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800';
      case Classification.PARTIALLY_TRUE: return 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800';
      default: return 'text-gray-600 bg-gray-50 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700';
    }
  };

  const getStatusIcon = (status: Classification) => {
    switch (status) {
      case Classification.TRUE: return <CheckCircle className="w-8 h-8 mr-3" />;
      case Classification.FALSE: return <XCircle className="w-8 h-8 mr-3" />;
      case Classification.PARTIALLY_TRUE: return <AlertCircle className="w-8 h-8 mr-3" />;
      default: return <HelpCircle className="w-8 h-8 mr-3" />;
    }
  };

  const statusStyle = getStatusColor(result.classification);
  const scoreColor = result.confidenceScore > 80 ? 'text-green-600 dark:text-green-400' : result.confidenceScore > 50 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400';

  return (
    <div className="w-full animate-fade-in-up">
      <div className={`rounded-xl border p-6 mb-6 ${statusStyle} transition-all duration-300`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            {getStatusIcon(result.classification)}
            <div>
              <h2 className="text-2xl font-bold tracking-tight">{result.classification.replace('_', ' ')}</h2>
              <p className="text-sm opacity-90 font-medium uppercase tracking-wider">Verification Verdict</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${scoreColor}`}>{result.confidenceScore}%</div>
            <p className="text-xs opacity-75">Confidence Score</p>
          </div>
        </div>
        
        <p className="text-lg leading-relaxed mb-4 opacity-90 border-t border-black/10 dark:border-white/10 pt-4">
          {result.explanation}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-900 dark:text-white">
            <BarChart2 className="w-5 h-5 mr-2 text-brand-600" />
            Key Reasoning
          </h3>
          <ul className="space-y-3">
            {result.reasoning.map((point, index) => (
              <li key={index} className="flex items-start">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 mr-3"></span>
                <span className="text-gray-600 dark:text-gray-300">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-900 dark:text-white">
            <ExternalLink className="w-5 h-5 mr-2 text-brand-600" />
            Verified Sources
          </h3>
          {result.verifiableSources.length > 0 ? (
            <ul className="space-y-3">
              {result.verifiableSources.map((source, index) => (
                <li key={index} className="flex items-start group">
                   <a 
                    href={source.startsWith('http') ? source : '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-brand-600 dark:text-brand-400 hover:underline flex items-center break-all text-sm"
                   >
                     {source}
                     <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                   </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 italic text-sm">No direct links provided by the model. Try searching for key terms.</p>
          )}
        </div>
      </div>
    </div>
  );
};
