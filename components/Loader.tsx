import React from 'react';

const Loader: React.FC<{ region: string }> = ({ region }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-pulse">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-500/30 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl">
          🤖
        </div>
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">Analizuję rynek: {region}</h3>
      <p className="text-slate-400 max-w-md mx-auto">
        Przeszukuję portale finansowe, sprawdzam wskaźniki techniczne i opinie analityków. To może potrwać kilka sekund...
      </p>
    </div>
  );
};

export default Loader;