import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-800/50 rounded-2xl min-h-[500px]">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-500"></div>
      <h2 className="mt-6 text-xl font-semibold text-gray-200">Styling your photos & writing captions...</h2>
      <p className="mt-2 text-gray-400 text-center">This might take a moment. The AI is working its magic!</p>
    </div>
  );
};
