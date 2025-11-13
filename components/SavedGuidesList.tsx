
import React from 'react';
import type { Guide } from '../types';

interface SavedGuidesListProps {
  guides: Guide[];
  onSelectGuide: (id: string) => void;
  onDeleteGuide: (id: string) => void;
  activeGuideId?: string | null;
}

const SavedGuidesList: React.FC<SavedGuidesListProps> = ({ guides, onSelectGuide, onDeleteGuide, activeGuideId }) => {
  if (guides.length === 0) {
    return (
      <div className="border-2 border-stone-900 p-4 bg-amber-100 text-stone-600">
        <h2 className="text-2xl text-stone-900 mb-2">Saved Guides</h2>
        <p>No guides saved yet. Create a new one to get started!</p>
      </div>
    );
  }

  return (
    <div className="border-2 border-stone-900 p-4 bg-amber-100 space-y-3">
      <h2 className="text-2xl mb-2">Saved Guides</h2>
      <ul className="space-y-2">
        {guides.map((guide) => (
          <li key={guide.id} className="flex items-center gap-2">
            <button
              onClick={() => onSelectGuide(guide.id)}
              className={`w-full text-left px-3 py-2 border-2 border-stone-900 hover:bg-amber-200 truncate ${
                activeGuideId === guide.id ? 'bg-yellow-300' : 'bg-amber-50'
              }`}
            >
              <span className="block font-bold">{guide.city}</span>
              <span className="block text-sm text-stone-700 truncate">{guide.topic}</span>
            </button>
            <button
                onClick={() => onDeleteGuide(guide.id)}
                title="Delete Guide"
                className="flex-shrink-0 bg-red-400 text-stone-900 border-2 border-stone-900 p-2 h-full hover:bg-red-300 active:translate-y-px active:translate-x-px"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SavedGuidesList;
