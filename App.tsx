import React, { useState } from 'react';
import { DUNHUANG_COLORS } from './constants';
import { ColorData } from './types';
import { ColorStripe } from './components/ColorStripe';
import { DetailOverlay } from './components/DetailOverlay';

const App: React.FC = () => {
  const [activeColor, setActiveColor] = useState<ColorData | null>(null);
  const [hoveredColor, setHoveredColor] = useState<ColorData | null>(null);

  // The background color logic: use hovered if available, otherwise default to a neutral stone or the active modal color (though modal covers it)
  // For the main "screen background change" effect requested.
  const backgroundColor = hoveredColor ? hoveredColor.hex : '#f5f5f4'; // warm gray default
  const textColorClass = hoveredColor?.textColor || 'text-stone-800';

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col transition-colors duration-700 ease-out" style={{ backgroundColor }}>
      
      {/* Dynamic Background Overlay for smoother transitions if needed, simpler to just set on parent div above */}
      
      {/* Header / Branding */}
      <header className="absolute top-0 left-0 w-full p-6 z-40 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className={`text-xl md:text-2xl font-chinese font-bold tracking-widest transition-colors duration-500 ${textColorClass}`}>
            Louise Lee的敦煌色彩数字档案
          </h1>
          <p className={`text-xs uppercase tracking-[0.2em] mt-2 opacity-80 transition-colors duration-500 ${textColorClass} font-serif`}>
            Digital Archive of Dunhuang Colors
          </p>
        </div>
        
        {/* Dynamic Context Info - Appears on Hover */}
        <div className={`text-right transition-opacity duration-500 ${hoveredColor ? 'opacity-100' : 'opacity-0'}`}>
           <div className={`font-mono text-sm font-bold ${textColorClass}`}>
             {hoveredColor?.rgb}
           </div>
           <div className={`font-chinese text-lg mt-1 opacity-90 ${textColorClass}`}>
             {hoveredColor?.poem.substring(0, 10)}...
           </div>
        </div>
      </header>

      {/* Main Content Area - The Color Archive */}
      <main className="flex-1 flex w-full h-full pt-24 pb-12 px-4 md:px-12 items-center justify-center z-10">
        <div className="w-full h-full max-h-[80vh] flex shadow-2xl overflow-hidden rounded-sm ring-1 ring-black/5 bg-white">
          {DUNHUANG_COLORS.map((color, index) => (
            <ColorStripe
              key={color.id}
              index={index}
              color={color}
              isActive={false} // We don't use 'active' state in the list for expansion anymore, we use overlay
              onHover={setHoveredColor}
              onClick={setActiveColor}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-0 w-full p-6 z-40 flex justify-between items-end pointer-events-none">
        <div className={`text-[10px] font-mono opacity-50 transition-colors duration-500 ${textColorClass}`}>
          PROJECT: DIGITAL HUMANITIES<br/>
          DATA SOURCE: DUNHUANG RESEARCH ACADEMY
        </div>
        <div className={`text-[10px] font-mono opacity-50 transition-colors duration-500 ${textColorClass} text-right`}>
          © 2024 LOUISE LEE<br/>
          POWERED BY GOOGLE GEMINI
        </div>
      </footer>

      {/* Detail Overlay */}
      {activeColor && (
        <DetailOverlay 
          color={activeColor} 
          onClose={() => setActiveColor(null)} 
        />
      )}

    </div>
  );
};

export default App;