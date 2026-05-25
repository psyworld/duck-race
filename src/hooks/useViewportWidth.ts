import { useEffect, useState } from 'react';
import { MIN_VIEWPORT_WIDTH } from '../race/constants';

export function useViewportWidth() {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : MIN_VIEWPORT_WIDTH,
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return {
    width,
    isTooNarrow: width < MIN_VIEWPORT_WIDTH,
  };
}
