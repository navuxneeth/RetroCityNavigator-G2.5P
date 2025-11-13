
import React, { useState } from 'react';

interface CityInputFormProps {
  onGenerate: (city: string, topic: string) => void;
}

const CityInputForm: React.FC<CityInputFormProps> = ({ onGenerate }) => {
  const [city, setCity] = useState('');
  const [topic, setTopic] = useState('');
  const [error, setError] = useState('');
  
  const popularTopics = [
    "best coffee shops",
    "public transit routes",
    "safest walking paths",
    "must-see landmarks",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim() || !topic.trim()) {
      setError('Both city and topic are required!');
      return;
    }
    setError('');
    onGenerate(city, topic);
  };
  
  const handleTopicClick = (selectedTopic: string) => {
    setTopic(selectedTopic);
  };

  return (
    <div className="space-y-6 animate-fade-in">
        <div>
            <h2 className="text-2xl md:text-3xl mb-2">Create a New Guide</h2>
            <p>Enter a city and what you want to learn about it. The AI will use real-time Google Maps data to generate your guide.</p>
        </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="city" className="block mb-1">
            CITY:
          </label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Neo-Tokyo"
            className="w-full bg-amber-50 border-2 border-stone-900 p-2 text-lg focus:outline-none focus:bg-white"
          />
        </div>
        <div>
          <label htmlFor="topic" className="block mb-1">
            TOPIC:
          </label>
          <input
            id="topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. memorize routes to the best ramen spots"
            className="w-full bg-amber-50 border-2 border-stone-900 p-2 text-lg focus:outline-none focus:bg-white"
          />
        </div>
        
        <div className="pt-2">
            <p className="mb-2">Or pick a popular topic:</p>
            <div className="flex flex-wrap gap-2">
                {popularTopics.map(t => (
                    <button 
                        key={t}
                        type="button"
                        onClick={() => handleTopicClick(t)}
                        className="bg-amber-200 border-2 border-stone-900 px-3 py-1 hover:bg-amber-300 text-base"
                    >
                        {t}
                    </button>
                ))}
            </div>
        </div>

        {error && <p className="text-red-600">{error}</p>}
        <button
          type="submit"
          className="w-full bg-green-400 text-stone-900 border-2 border-stone-900 px-4 py-3 text-xl hover:bg-green-300 active:translate-y-px active:translate-x-px"
        >
          Generate Guide
        </button>
      </form>
    </div>
  );
};

export default CityInputForm;
