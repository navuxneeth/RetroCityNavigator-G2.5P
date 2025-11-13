
import React from 'react';
import type { Guide } from '../types';

interface GuideDisplayProps {
  guide: Guide;
}

const GuideDisplay: React.FC<GuideDisplayProps> = ({ guide }) => {
  return (
    <div className="space-y-6 h-full flex flex-col animate-fade-in">
      <header>
        <h2 className="text-3xl md:text-4xl">{guide.city}</h2>
        <p className="text-stone-700 text-xl">Topic: {guide.topic}</p>
      </header>
      
      <div className="flex-grow overflow-y-auto pr-2">
        <div
          className="whitespace-pre-wrap leading-relaxed"
          dangerouslySetInnerHTML={{ __html: guide.content.replace(/\n/g, '<br />') }}
        />
      </div>

      {guide.sources.length > 0 && (
        <div className="pt-4 border-t-2 border-stone-900 border-dashed mt-auto">
          <h3 className="text-xl mb-2">Sources (from Google Maps):</h3>
          <ul className="space-y-1 list-disc list-inside">
            {guide.sources.map((source, index) => (
              <li key={index}>
                <a
                  href={source.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-500 underline"
                >
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default GuideDisplay;
