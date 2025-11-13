
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full space-y-4">
      <div className="w-16 h-16 border-4 border-dashed border-stone-900 rounded-full animate-spin"></div>
      <p className="text-2xl animate-pulse">Generating your guide...</p>
      <p className="text-center text-stone-600">Please wait, the AI is charting your course.</p>
    </div>
  );
};

export default Loader;
