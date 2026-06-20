
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselItem {
  title: string;
  text: string;
  image: string;
}

interface ImageCarouselProps {
  items: CarouselItem[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Slide Image */}
      {items.map((item, index) => (
        <div key={index} className={`absolute inset-0 transition-opacity duration-500 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
           <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
           {/* Overlay for darkened effect */}
           <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* Text Card Overlay (Bottom Left) */}
      <div className="absolute bottom-10 left-10 bg-white p-10 max-w-md shadow-2xl">
        <div className="w-16 h-1 bg-red-500 mb-6"></div>
        <p className="text-red-500 font-bold uppercase text-xs mb-2 tracking-widest">Reflexión Teológica</p>
        <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 text-slate-900">{items[currentIndex].title}</h2>
        <p className="text-sm text-slate-700 leading-relaxed">{items[currentIndex].text}</p>
      </div>

      {/* Navigation Arrows (Bottom Right) */}
      <div className="absolute bottom-10 right-10 flex bg-red-500">
        <button onClick={prevSlide} className="p-4 text-white hover:bg-red-600 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className="p-4 text-white hover:bg-red-600 transition-colors">
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Navigation Dots (Further Bottom Right) */}
      <div className="absolute bottom-2 right-10 flex gap-2">
        {items.map((_, index) => (
          <div key={index} className={`w-3 h-3 rounded-full ${index === currentIndex ? 'bg-red-500' : 'bg-white border border-slate-500'}`} />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
