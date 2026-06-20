import React, { useState, useRef } from 'react';

interface ImageComparisonProps {
  beforeImage: string;
  afterImage: string;
  question?: string;
}

const ImageComparisonSlider: React.FC<ImageComparisonProps> = ({ beforeImage, afterImage, question }) => {
  const [sliderValue, setSliderValue] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderValue(Number(e.target.value));
  };

  return (
    <div className="w-full flex flex-col items-center">
      {question && <h2 className="text-2xl font-black text-center mb-6 uppercase text-slate-900">{question}</h2>}
      <div className="relative w-full h-[500px] overflow-hidden select-none border-4 border-white shadow-xl" ref={containerRef}>
      {/* Before Image (Left) */}
      <div 
        className="absolute top-0 left-0 h-full overflow-hidden" 
        style={{ width: `${sliderValue}%` }}
      >
        <img 
          src={beforeImage} 
          alt="Antes" 
          className="h-full w-full object-cover" 
          style={{ width: '100vw', maxWidth: 'none' }}
        />
        <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 text-sm font-bold uppercase tracking-widest">Antes (Construcción)</div>
      </div>

      {/* After Image (Right) */}
      <div 
        className="absolute top-0 right-0 h-full overflow-hidden" 
        style={{ width: `${100 - sliderValue}%` }}
      >
        <img 
          src={afterImage} 
          alt="Después" 
          className="h-full w-full object-cover" 
          style={{ width: '100vw', maxWidth: 'none', marginLeft: `-${sliderValue}vw` }}
        />
        <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 text-sm font-bold uppercase tracking-widest">Después (Terminada)</div>
      </div>

      {/* Slider Input */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderValue}
        onChange={handleSliderChange}
        className="absolute top-0 left-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />

      {/* Slider Handle */}
      <div 
        className="absolute top-0 h-full w-1 bg-white z-10 pointer-events-none"
        style={{ left: `${sliderValue}%` }}
      >
        <div className="absolute top-1/2 -ml-3 h-6 w-6 rounded-full bg-white border-2 border-slate-900 shadow-md flex items-center justify-center">
            <div className="w-1 h-3 bg-slate-900 mx-[1px]"></div>
            <div className="w-1 h-3 bg-slate-900 mx-[1px]"></div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ImageComparisonSlider;
