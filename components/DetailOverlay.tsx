import React, { useState } from 'react';
import { ColorData, AnalysisState } from '../types';
import { getCulturalAnalysis } from '../services/geminiService';

interface DetailOverlayProps {
  color: ColorData;
  onClose: () => void;
}

export const DetailOverlay: React.FC<DetailOverlayProps> = ({ color, onClose }) => {
  const [analysis, setAnalysis] = useState<AnalysisState>({
    loading: false,
    content: null,
    error: null,
  });

  const handleAnalyze = async () => {
    setAnalysis({ loading: true, content: null, error: null });
    try {
      const result = await getCulturalAnalysis(color);
      setAnalysis({ loading: false, content: result, error: null });
    } catch (err) {
      setAnalysis({ loading: false, content: null, error: 'Failed to analyze.' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Card */}
      <div className="relative bg-white/95 w-full max-w-4xl h-[90vh] md:h-[80vh] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fadeIn">
        
        {/* Left Side: Color Block */}
        <div 
          className="w-full md:w-1/3 h-48 md:h-full relative flex items-center justify-center p-8 transition-colors duration-700"
          style={{ backgroundColor: color.hex }}
        >
          <div className={`font-chinese vertical-text text-6xl md:text-8xl font-bold tracking-widest ${color.textColor} drop-shadow-lg`}>
            {color.name}
          </div>
          <div className={`absolute bottom-6 left-6 font-mono text-sm opacity-60 ${color.textColor}`}>
            {color.hex.toUpperCase()}
          </div>
        </div>

        {/* Right Side: Information */}
        <div className="w-full md:w-2/3 p-8 md:p-12 flex flex-col overflow-y-auto no-scrollbar">
          <div className="flex justify-between items-start mb-8 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-4xl font-serif text-gray-900 mb-1">{color.pinyin}</h2>
              <p className="text-gray-400 text-sm uppercase tracking-widest">Digital Archive ID: {color.id.toUpperCase()}</p>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-900 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-10 font-mono text-xs text-gray-500">
            <div>
              <span className="block font-bold text-gray-900 mb-1">RGB</span>
              {color.rgb}
            </div>
            <div>
              <span className="block font-bold text-gray-900 mb-1">CMYK</span>
              {color.cmyk}
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Poetic Context</h3>
            <blockquote className="font-chinese text-2xl text-gray-800 leading-relaxed border-l-4 border-gray-200 pl-4 italic">
              "{color.poem}"
              {color.poemAuthor && <footer className="text-base text-gray-500 mt-2 not-italic">— {color.poemAuthor}</footer>}
            </blockquote>
          </div>

          <div className="mt-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Digital Humanities Analysis</h3>
              <button
                onClick={handleAnalyze}
                disabled={analysis.loading || !!analysis.content}
                className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white text-xs uppercase tracking-wider hover:bg-stone-700 disabled:opacity-50 transition-colors"
              >
                {analysis.loading ? 'Analyzing...' : analysis.content ? 'Analyzed' : 'Generate Analysis'}
                {!analysis.loading && !analysis.content && (
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                     <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                   </svg>
                )}
              </button>
            </div>

            <div className="min-h-[100px] bg-gray-50 p-6 rounded-sm text-sm leading-7 text-gray-700 font-serif">
              {analysis.loading && (
                <div className="flex items-center gap-2 text-gray-400 animate-pulse">
                  <span>Consulting the archives...</span>
                </div>
              )}
              {analysis.error && <span className="text-red-500">{analysis.error}</span>}
              {analysis.content ? (
                <p className="animate-fadeIn">{analysis.content}</p>
              ) : !analysis.loading && (
                <p className="text-gray-400 italic">Click the button above to use AI to retrieve historical pigment data and cultural significance...</p>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
