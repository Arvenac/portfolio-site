import React, { useEffect, useRef } from 'react';

const PLAYER_SPEED = 200; // pixels per second
const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 360;

const SimpleGame = () => {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    player: { x: 50, y: 50, size: 32, color: '#4ade80' },
    keys: {},
    lastTime: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let animationFrame;

    const handleKeyDown = (event) => {
      stateRef.current.keys[event.key.toLowerCase()] = true;
    };

    const handleKeyUp = (event) => {
      stateRef.current.keys[event.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const update = (timestamp) => {
      const state = stateRef.current;
      const delta = state.lastTime ? (timestamp - state.lastTime) / 1000 : 0;
      state.lastTime = timestamp;
      const { player, keys } = state;
      const velocity = PLAYER_SPEED * delta;

      if (keys['arrowup'] || keys['w']) player.y -= velocity;
      if (keys['arrowdown'] || keys['s']) player.y += velocity;
      if (keys['arrowleft'] || keys['a']) player.x -= velocity;
      if (keys['arrowright'] || keys['d']) player.x += velocity;

      player.x = Math.max(0, Math.min(CANVAS_WIDTH - player.size, player.x));
      player.y = Math.max(0, Math.min(CANVAS_HEIGHT - player.size, player.y));

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, CANVAS_WIDTH - 2, CANVAS_HEIGHT - 2);

      ctx.fillStyle = player.color;
      ctx.fillRect(player.x, player.y, player.size, player.size);

      animationFrame = window.requestAnimationFrame(update);
    };

    animationFrame = window.requestAnimationFrame(update);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">Mini 2D Game Sandbox</h2>
        <p className="text-sm text-gray-300">
          Move the square with arrow keys or WASD to explore the playfield.
        </p>
      </div>
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="w-full max-w-3xl border border-gray-700 rounded shadow-lg bg-slate-900"
      />
    </div>
  );
};

export default SimpleGame;
