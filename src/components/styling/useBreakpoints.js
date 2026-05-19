import { useState, useEffect } from 'react';

const screens = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

/**
 * @param {'sm' | 'md' | 'lg' | 'xl' | '2xl'} breakpoint
 * @returns {boolean}
 */
export function useBreakpoints(breakpoint) {
  // Get the pixel value for the requested breakpoint (e.g., '768px')
  const width = screens[breakpoint];
  
  const [targetReached, setTargetReached] = useState(false);

  useEffect(() => {
    if (!width) return;

    // Create a media query list (e.g., "(min-width: 768px)")
    const media = window.matchMedia(`(min-width: ${width})`);
    
    // Set initial state
    setTargetReached(media.matches);

  
    /**
     * Listen for screen resize changes 
     * @param {*} e 
     * @returns 
     */
    const listener = (e) => setTargetReached(e.matches);
    media.addEventListener('change', listener);
    
    return () => media.removeEventListener('change', listener);
  }, [width]);

  return targetReached;
}