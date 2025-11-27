import React, { useEffect, useRef } from 'react';

const PixelBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Grid configuration
    const spacing = 11; // Closer spacing for a denser grid
    const squareSize = 2; // Square pixels
    let dots: Pixel[] = [];

    class Pixel {
      x: number;
      y: number;
      baseOpacity: number;
      breathingSpeed: number;
      breathingPhase: number;
      hasBreathing: boolean;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;

        // Base opacity: mostly very subtle to form the grid structure
        this.baseOpacity = 0.04 + Math.random() * 0.04;

        // Randomly assign breathing property (about 35% of dots)
        this.hasBreathing = Math.random() > 0.65;

        // Random speed and phase for organic feel
        this.breathingSpeed = Math.random() * 0.003 + 0.0005;
        this.breathingPhase = Math.random() * Math.PI * 2;
      }

      update(time: number, mouseX: number, mouseY: number) {
        let currentOpacity = this.baseOpacity;

        // Apply breathing to selected dots
        if (this.hasBreathing) {
          const breath = (Math.sin(time * this.breathingSpeed + this.breathingPhase) + 1) / 2;
          // Add a pulse to the opacity
          currentOpacity += breath * 0.15;
        }

        // Mouse interaction commented out as requested
        /*
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const hoverRadius = 250;
        
        if (dist < hoverRadius) {
          const hoverEffect = 1 - dist / hoverRadius;
          currentOpacity += Math.pow(hoverEffect, 2.5) * 0.5; 
        }
        */

        // Clamp opacity
        if (currentOpacity > 1) currentOpacity = 1;
        if (currentOpacity < 0) currentOpacity = 0;

        return currentOpacity;
      }
    }

    const initPixels = () => {
      dots = [];
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          // Draw relative to grid
          const x = i * spacing;
          const y = j * spacing;
          dots.push(new Pixel(x, y));
        }
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initPixels();
    };

    // Mouse tracking
    const mouseX = -1000;
    const mouseY = -1000;

    // const handleMouseMove = (e: MouseEvent) => {
    //   const rect = canvas.getBoundingClientRect();
    //   mouseX = e.clientX - rect.left;
    //   mouseY = e.clientY - rect.top;
    // };

    window.addEventListener('resize', handleResize);
    // window.addEventListener('mousemove', handleMouseMove);

    // Initial setup
    handleResize();

    // Animation Loop
    let animationFrameId: number;
    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      dots.forEach(dot => {
        const opacity = dot.update(time, mouseX, mouseY);

        // Optimization: Only draw if visible enough
        if (opacity > 0.02) {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
          // Draw square pixel
          ctx.fillRect(dot.x, dot.y, squareSize, squareSize);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      // window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full"
    />
  );
};

export default PixelBackground;