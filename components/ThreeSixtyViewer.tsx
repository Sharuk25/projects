
import React, { useState, useRef, MouseEvent } from 'react';

interface ThreeSixtyViewerProps {
  imageUrl: string;
}

const ThreeSixtyViewer: React.FC<ThreeSixtyViewerProps> = ({ imageUrl }) => {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!viewerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - viewerRef.current.offsetLeft);
    setScrollLeft(viewerRef.current.scrollLeft);
    viewerRef.current.style.cursor = 'grabbing';
  };

  const handleMouseUp = () => {
    if (!viewerRef.current) return;
    setIsDragging(false);
    viewerRef.current.style.cursor = 'grab';
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !viewerRef.current) return;
    e.preventDefault();
    const x = e.pageX - viewerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Multiplier for faster panning
    viewerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="relative w-full h-[60vh] max-h-[500px] select-none bg-slate-200 rounded-lg">
      <div
        ref={viewerRef}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="absolute inset-0 cursor-grab active:cursor-grabbing overflow-hidden rounded-lg"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div
          className="h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${imageUrl})`,
            width: '200%', // Make the image container wider than the viewport
            backgroundRepeat: 'repeat-x', // Use repeat-x for seamless wrapping
          }}
        ></div>
      </div>
       <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-sm px-4 py-2 rounded-full pointer-events-none">
        Click and drag to look around
      </div>
    </div>
  );
};

export default ThreeSixtyViewer;
