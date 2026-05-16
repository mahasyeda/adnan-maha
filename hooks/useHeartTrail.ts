import { useEffect } from 'react';

interface Heart {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function useHeartTrail() {
  useEffect(() => {
    let heartId = 0;
    const hearts: Heart[] = [];

    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.7) {
        const heart: Heart = {
          id: heartId++,
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4 - 2,
        };
        hearts.push(heart);

        const heartEl = document.createElement('div');
        heartEl.innerHTML = '❤️';
        heartEl.style.position = 'fixed';
        heartEl.style.left = `${heart.x}px`;
        heartEl.style.top = `${heart.y}px`;
        heartEl.style.pointerEvents = 'none';
        heartEl.style.fontSize = '20px';
        heartEl.style.zIndex = '9999';
        heartEl.style.opacity = '1';
        document.body.appendChild(heartEl);

        let opacity = 1;
        let x = heart.x;
        let y = heart.y;
        const startTime = Date.now();

        const animate = () => {
          const elapsed = Date.now() - startTime;
          if (elapsed > 600) {
            heartEl.remove();
            hearts.splice(hearts.indexOf(heart), 1);
            return;
          }

          opacity = 1 - elapsed / 600;
          x += heart.vx;
          y += heart.vy;
          heart.vy += 0.2; // gravity

          heartEl.style.opacity = opacity.toString();
          heartEl.style.transform = `translate(${x}px, ${y}px) scale(${opacity})`;
          requestAnimationFrame(animate);
        };
        animate();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
}
