import { useEffect } from 'react';

export function useKonamiCode(onSuccess: () => void) {
  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let position = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key === 'b' || e.key === 'a' ? e.key : e.code.replace('Arrow', 'Arrow');
      
      if (key === konamiCode[position]) {
        position++;
        if (position === konamiCode.length) {
          onSuccess();
          position = 0;
        }
      } else {
        position = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSuccess]);
}
