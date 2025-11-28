import React from 'react';
import { ColorData } from '../types';

interface ColorStripeProps {
  color: ColorData;
  isActive: boolean;
  onHover: (color: ColorData) => void;
  onClick: (color: ColorData) => void;
  index: number;
}

export const ColorStripe: React.FC<ColorStripeProps> = ({ 
  color, 
  isActive, 
  onHover, 
  onClick,
  index 
}) => {
  return (
    <div
      className={`
        relative h-full flex-1 cursor-pointer transition-all duration-500 ease-in-out group
        ${isActive ? 'flex-[3]' : 'flex-1 hover:flex-[1.5]'}
        border-r border-white/10
      `}
      style={{ backgroundColor: color.hex }}
      onMouseEnter={() => onHover(color)}
      onClick={() => onClick(color)}
    >
      <div className={`
        absolute inset-0 flex flex-col items-center justify-end py-10 opacity-70 group-hover:opacity-100 transition-opacity duration-300
        ${isActive ? 'opacity-100' : ''}
      `}>
        {/* Chinese Name - Vertical Text */}
        <div className={`
          font-chinese text-2xl md:text-4xl vertical-text tracking-[0.3em] mb-4 font-bold drop-shadow-md
          ${color.textColor}
          transition-transform duration-500
          ${isActive ? '-translate-y-12 scale-110' : 'translate-y-0'}
        `}>
          {color.name}
        </div>
        
        {/* Pinyin - Visible mostly on hover or active */}
        <div className={`
          text-xs md:text-sm uppercase tracking-widest font-serif opacity-0 group-hover:opacity-100 transition-opacity delay-100
          vertical-text ${color.textColor}
          ${isActive ? 'opacity-100' : ''}
        `}>
          {color.pinyin}
        </div>

        {/* Index for digital feeling */}
        <div className={`absolute top-4 font-mono text-[10px] opacity-40 ${color.textColor}`}>
          NO.{String(index + 1).padStart(2, '0')}
        </div>
      </div>
    </div>
  );
};
