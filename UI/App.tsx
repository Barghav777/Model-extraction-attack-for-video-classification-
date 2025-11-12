import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import VideoUploader from './components/VideoUploader';
import VideoPlayer from './components/VideoPlayer';
import ResultsDisplay from './components/ResultsDisplay';
import Loader from './components/Loader';
import { analyzeVideo } from './services/apiService';
import type { AnalysisResult } from './types';

// Type for the selection
type TargetVictim = 'swin_t' | 'movinet';

const App: React.FC = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedVictim, setSelectedVictim] = useState<TargetVictim>('swin_t'); // Default

  useEffect(() => {
    if (!videoFile) return;

    const objectUrl = URL.createObjectURL(videoFile);
    setVideoUrl(objectUrl);
    setResults(null);
    setError(null);
    setIsLoading(true);

    const performAnalysis = async () => {
      try {
        const analysisResults = await analyzeVideo(videoFile, selectedVictim);
        setResults(analysisResults);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error.';
        setError(`Failed to analyze: ${msg}`);
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    performAnalysis();

    return () => {
        if (objectUrl) {
            URL.revokeObjectURL(objectUrl);
            setVideoUrl(null);
        }
    };
  }, [videoFile, selectedVictim]);

  const handleFileSelect = useCallback((file: File | null) => {
    setVideoFile(file);
  }, []);

  const handleVictimChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      setSelectedVictim(event.target.value as TargetVictim);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Upload Section */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-cyan-400 tracking-wide">1. Upload & Select Target</h2>
            {/* Victim Selection Dropdown */}
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
              <label htmlFor="victimSelect" className="block text-sm font-medium text-slate-300 mb-2">
                Select Target Victim Model:
              </label>
              <select
                id="victimSelect"
                value={selectedVictim}
                onChange={handleVictimChange}
                disabled={isLoading}
                className="w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm p-2 text-white focus:ring-cyan-500 focus:border-cyan-500 disabled:opacity-50"
              >
                <option value="swin_t">Swin-T (Kinetics-400)</option>
                <option value="movinet">MoViNet-A2 (Kinetics-600)</option>
              </select>
            </div>
            <VideoUploader onFileSelect={handleFileSelect} disabled={isLoading} />
            {videoUrl && <VideoPlayer src={videoUrl} />}
          </div>

          {/* Results Section */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-cyan-400 tracking-wide">
              2. Analysis Results ({selectedVictim === 'swin_t' ? 'Swin-T Target' : 'MoViNet Target'})
            </h2>
            <div className="bg-slate-800/50 rounded-lg p-6 min-h-[300px] border border-slate-700 backdrop-blur-sm">
              {isLoading && <Loader />}
              {error && <p className="text-red-400 text-center">{error}</p>}
              {!isLoading && !results && !error && (
                <div className="flex items-center justify-center h-full">
                  <p className="text-slate-400">Upload video & select target.</p>
                </div>
              )}
              {/* --- Pass selectedVictim prop here --- */}
              {results && <ResultsDisplay results={results} targetVictim={selectedVictim} />}
              {/* --- */}
            </div>
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-slate-500 text-sm">
        <p>Bosch | High Prep | Inter IIT Tech Meet 10.0</p>
      </footer>
    </div>
  );
};

export default App;