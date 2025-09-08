/**
 * DrawingBoard.jsx
 * 
 * Interactive drawing canvas component with touch and mouse support
 * Features color picker, brush size control, and clear functionality
 * 
 * @author Claude Code
 */

import React, { useRef, useEffect, useState } from 'react';

/**
 * Drawing board component with canvas and controls
 */
export default function DrawingBoard() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#DC143C');
  const [brushSize, setBrushSize] = useState(3);

  /**
   * Initialize canvas drawing event listeners
   */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    /**
     * Start drawing
     * @param {Event} e - Mouse or touch event
     */
    const startDrawing = (e) => {
      setIsDrawing(true);
      draw(e);
    };

    /**
     * Handle touch events by converting to mouse events
     * @param {TouchEvent} e - Touch event
     */
    const handleTouch = (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      if (!touch) return;

      const mouseEvent = new MouseEvent(
        e.type === 'touchstart' ? 'mousedown' : 
        e.type === 'touchmove' ? 'mousemove' : 'mouseup',
        {
          clientX: touch.clientX,
          clientY: touch.clientY
        }
      );
      
      if (e.type === 'touchstart') {
        startDrawing(mouseEvent);
      } else if (e.type === 'touchmove') {
        draw(mouseEvent);
      }
    };

    /**
     * Draw on canvas
     * @param {Event} e - Mouse or converted touch event
     */
    const draw = (e) => {
      if (!isDrawing) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.strokeStyle = color;

      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    };

    /**
     * Stop drawing
     */
    const stopDrawing = () => {
      if (isDrawing) {
        ctx.beginPath();
        setIsDrawing(false);
      }
    };

    // Mouse events
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // Touch events for mobile
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);

    // Cleanup event listeners
    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseout', stopDrawing);
      canvas.removeEventListener('touchstart', handleTouch);
      canvas.removeEventListener('touchmove', handleTouch);
      canvas.removeEventListener('touchend', stopDrawing);
    };
  }, [isDrawing, color, brushSize]);

  /**
   * Clear the canvas
   */
  const handleClear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="activity-section">
      <h3>Drawing Board</h3>
      
      {/* Canvas element */}
      <canvas 
        ref={canvasRef}
        width={400}
        height={300}
        style={{
          border: '3px solid var(--soft-red)',
          borderRadius: '10px',
          cursor: 'crosshair',
          marginBottom: '1rem',
          boxShadow: '0 4px 15px var(--shadow)',
          touchAction: 'none' // Prevent scrolling on touch devices
        }}
      />
      
      {/* Drawing controls */}
      <div className="drawing-controls">
        <button onClick={handleClear}>Clear</button>
        
        <input 
          type="color" 
          value={color}
          onChange={(e) => setColor(e.target.value)}
          style={{
            width: '50px',
            height: '35px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        />
        
        <input 
          type="range" 
          min="1" 
          max="20" 
          value={brushSize}
          onChange={(e) => setBrushSize(parseInt(e.target.value))}
          style={{ width: '100px' }}
        />
        
        <span style={{ fontSize: '0.9rem', opacity: '0.7' }}>
          Size: {brushSize}px
        </span>
      </div>
    </div>
  );
}