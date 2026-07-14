import React, { useState, useRef } from 'react';

const ImageComparison = ({ beforeImage, afterImage }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden cursor-ew-resize select-none shadow-2xl border border-gray-200/60"
    >
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt="After construction"
        className="absolute inset-0 w-full h-full object-cover"
        draggable="false"
      />
      <div className="absolute bottom-4 right-4 bg-primary px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-md">
        After Build
      </div>

      {/* Before Image (Clipping Overlay) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img
          src={beforeImage}
          alt="Before construction"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: containerRef.current?.getBoundingClientRect().width || '100%' }}
          draggable="false"
        />
        <div className="absolute bottom-4 left-4 bg-accent px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-md">
          Before Groundbreak
        </div>
      </div>

      {/* Divider and Drag handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10 shadow-lg"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white border-2 border-primary rounded-full flex items-center justify-center shadow-lg">
          <span className="text-primary font-black text-xs">&lt;&gt;</span>
        </div>
      </div>
    </div>
  );
};

export default ImageComparison;
