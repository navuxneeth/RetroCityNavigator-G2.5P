
import React, { useState, useEffect, useCallback } from 'react';
import { Guide, Location, Source } from './types';
import { generateCityGuide } from './services/geminiService';
import CityInputForm from './components/CityInputForm';
import GuideDisplay from './components/GuideDisplay';
import SavedGuidesList from './components/SavedGuidesList';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [currentGuide, setCurrentGuide] = useState<Guide | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [isNewGuideMode, setIsNewGuideMode] = useState<boolean>(true);

  useEffect(() => {
    // Load guides from localStorage on initial render
    try {
      const savedGuides = localStorage.getItem('retro-city-guides');
      if (savedGuides) {
        const parsedGuides = JSON.parse(savedGuides);
        setGuides(parsedGuides);
        if (parsedGuides.length > 0) {
          setIsNewGuideMode(false);
          setCurrentGuide(parsedGuides[0]);
        }
      }
    } catch (e) {
      console.error("Failed to load guides from localStorage", e);
      setError("Could not load saved guides.");
    }

    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (err) => {
          console.warn(`Geolocation error: ${err.message}`);
          // Don't block the app, just proceed without location
        }
      );
    }
  }, []);

  const saveGuidesToLocalStorage = (updatedGuides: Guide[]) => {
    try {
      localStorage.setItem('retro-city-guides', JSON.stringify(updatedGuides));
    } catch (e) {
      console.error("Failed to save guides to localStorage", e);
      setError("Could not save new guide.");
    }
  };

  const handleGenerateGuide = async (city: string, topic: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentGuide(null);
    setIsNewGuideMode(true);

    try {
      const newGuide = await generateCityGuide(city, topic, userLocation);
      const updatedGuides = [newGuide, ...guides];
      setGuides(updatedGuides);
      setCurrentGuide(newGuide);
      saveGuidesToLocalStorage(updatedGuides);
    } catch (err: any) {
      setError(`Failed to generate guide. ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectGuide = (guideId: string) => {
    const selectedGuide = guides.find(g => g.id === guideId);
    if (selectedGuide) {
      setCurrentGuide(selectedGuide);
      setIsNewGuideMode(false);
      setError(null);
    }
  };

  const handleCreateNew = () => {
    setCurrentGuide(null);
    setIsNewGuideMode(true);
    setError(null);
  };
  
  const handleDeleteGuide = (guideId: string) => {
    const updatedGuides = guides.filter(g => g.id !== guideId);
    setGuides(updatedGuides);
    saveGuidesToLocalStorage(updatedGuides);
    if(currentGuide?.id === guideId) {
        if(updatedGuides.length > 0) {
            setCurrentGuide(updatedGuides[0]);
            setIsNewGuideMode(false);
        } else {
            handleCreateNew();
        }
    }
  };

  return (
    <div className="bg-amber-50 text-stone-900 min-h-screen font-mono p-4 sm:p-6 md:p-8 text-lg md:text-xl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Controls and Saved Guides */}
        <aside className="lg:col-span-1 space-y-6">
          <header className="border-2 border-stone-900 p-4 bg-amber-100">
            <h1 className="text-3xl md:text-4xl">Retro City Navigator</h1>
            <p className="mt-1">Your pixelated guide to the world.</p>
          </header>
          
          <div className="border-2 border-stone-900 p-4 bg-amber-100">
            <button
                onClick={handleCreateNew}
                className="w-full bg-teal-400 text-stone-900 border-2 border-stone-900 px-4 py-2 hover:bg-teal-300 active:translate-y-px active:translate-x-px"
            >
              + New Guide
            </button>
          </div>

          <SavedGuidesList 
            guides={guides} 
            onSelectGuide={handleSelectGuide} 
            onDeleteGuide={handleDeleteGuide}
            activeGuideId={currentGuide?.id}
          />
        </aside>

        {/* Right Column: Main Content */}
        <main className="lg:col-span-2 border-2 border-stone-900 p-4 sm:p-6 bg-amber-100 min-h-[60vh]">
          {isNewGuideMode && !isLoading && !currentGuide && <CityInputForm onGenerate={handleGenerateGuide} />}
          {isLoading && <Loader />}
          {error && <div className="text-red-600 p-4 border-2 border-red-600 bg-red-100 whitespace-pre-wrap">{error}</div>}
          {currentGuide && !isLoading && <GuideDisplay guide={currentGuide} />}
        </main>
      </div>
       <footer className="text-center text-stone-500 mt-8 text-sm">
        <p>Powered by Gemini & Google Maps. Built for a retro future.</p>
      </footer>
    </div>
  );
};

export default App;
