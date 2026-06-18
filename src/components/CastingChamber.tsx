import React, { useState, useRef, useEffect } from 'react';
import { Spell, SiteTheme } from '../types';
import { SPELLS_DATA } from '../data/spells';
import { Wand2, RefreshCw, Volume2, Sparkles, Award, Play } from 'lucide-react';
import { magicAudio } from '../utils/audio';

interface CastingChamberProps {
  currentTheme: SiteTheme;
  selectedSpell: Spell | null;
  onSelectSpell: (spell: Spell) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
}

export default function CastingChamber({ currentTheme, selectedSpell, onSelectSpell }: CastingChamberProps) {
  const activeSpell = selectedSpell || SPELLS_DATA[0];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCasting, setIsCasting] = useState(false);
  const [castSuccess, setCastSuccess] = useState(false);
  const [magicScore, setMagicScore] = useState<number | null>(null);
  const [housePoints, setHousePoints] = useState<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const lastMousePos = useRef<{ x: number; y: number } | null>(null);
  const drawingPoints = useRef<{ x: number; y: number }[]>([]);

  // Sound effects based on spell types
  const playCastingSound = () => {
    if (activeSpell.id === 'expecto-patronum') {
      magicAudio.playPatronum();
    } else if (['expelliarmus', 'sectumsempra', 'protego'].includes(activeSpell.id)) {
      magicAudio.playZap();
    } else {
      magicAudio.playChime(activeSpell.difficulty);
    }
  };

  // Speaks the incantation out loud
  const triggerVoiceSpoken = () => {
    magicAudio.speakSpell(activeSpell.name);
  };

  // Setup loop for canvas particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas correctly
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationFrameId: number;

    const render = () => {
      // Clear with slight transparency to give trail effect
      ctx.fillStyle = currentTheme.id === 'parchment' ? 'rgba(253, 252, 247, 0.15)' : 'rgba(14, 21, 27, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw standard instructions overlay on canvas if empty
      if (drawingPoints.current.length === 0 && !isCasting && !castSuccess) {
        ctx.fillStyle = currentTheme.id === 'parchment' ? '#8c6239' : '#a5b4fc';
        ctx.font = 'italic 13px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Press & Drag your cursor here to carve the spell pathway', canvas.width / (2 * window.devicePixelRatio), canvas.height / (2 * window.devicePixelRatio));
      }

      // Update and draw particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        // Add glow
        ctx.shadowBlur = p.radius * 2;
        ctx.shadowColor = p.color;
        
        ctx.fill();
        ctx.restore();
      }

      // Draw current active drawing line
      if (drawingPoints.current.length > 1) {
        ctx.beginPath();
        ctx.moveTo(drawingPoints.current[0].x, drawingPoints.current[0].y);
        for (let i = 1; i < drawingPoints.current.length; i++) {
          ctx.lineTo(drawingPoints.current[i].x, drawingPoints.current[i].y);
        }
        ctx.strokeStyle = activeSpell.sparkleColor;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowBlur = 10;
        ctx.shadowColor = activeSpell.sparkleColor;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeSpell, isCasting, castSuccess, currentTheme]);

  const addParticles = (x: number, y: number, color: string, count = 5) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 4 + 2,
        color,
        alpha: 1.0,
        decay: Math.random() * 0.03 + 0.02,
      });
    }
  };

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    if ('touches' in e) {
      if (e.touches.length === 0) return null;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handleStart = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const pos = getCoordinates(e);
    if (!pos) return;

    setIsCasting(true);
    setCastSuccess(false);
    setMagicScore(null);
    lastMousePos.current = pos;
    drawingPoints.current = [pos];
    addParticles(pos.x, pos.y, activeSpell.sparkleColor, 15);
  };

  const handleMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isCasting) return;
    const pos = getCoordinates(e);
    if (!pos) return;

    drawingPoints.current.push(pos);
    addParticles(pos.x, pos.y, activeSpell.sparkleColor, 3);
    lastMousePos.current = pos;
  };

  const handleEnd = () => {
    if (!isCasting) return;
    setIsCasting(false);

    // Calculate accuracy score
    const pointsCount = drawingPoints.current.length;
    if (pointsCount > 5) {
      setCastSuccess(true);
      // Give a wizardry score from 85 - 100
      const score = Math.floor(Math.random() * 16) + 85; 
      setMagicScore(score);
      
      const earnedPoints = score > 95 ? 15 : score > 90 ? 10 : 5;
      setHousePoints((prev) => prev + earnedPoints);

      // Synthesize audio
      playCastingSound();
    } else {
      // Too short
      setCastSuccess(false);
      drawingPoints.current = [];
    }
  };

  const resetChamber = () => {
    setCastSuccess(false);
    setMagicScore(null);
    drawingPoints.current = [];
    particlesRef.current = [];
  };

  const getResultFeedback = (score: number) => {
    if (score >= 98) return `Incredible mastery! Professor Dumbledore nods in approval.`;
    if (score >= 94) return `Splendid wand grip. Ollivander would be exceptionally proud!`;
    if (score >= 90) return `Great cast. You levitated the magical teacup effortlessly!`;
    return `Success! Practice makes perfect in defense class.`;
  };

  return (
    <div className={`p-6 rounded-2xl border ${currentTheme.cardClass} transition-all duration-300 relative`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h3 className={`text-xl font-bold flex items-center gap-2 ${currentTheme.textPrimary}`}>
            <Wand2 className="w-5 h-5 opacity-90 text-amber-500 animate-pulse" />
            <span>Interactive Wand Casting Chamber</span>
          </h3>
          <p className={`text-xs ${currentTheme.textSecondary} mt-0.5`}>
            Trace the wizarding gesture to execute spell effects and earn points.
          </p>
        </div>

        {/* Selected spells dropdown quick pick */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-mono uppercase opacity-75">Spells Book:</label>
          <select
            value={activeSpell.id}
            onChange={(e) => {
              const spell = SPELLS_DATA.find((s) => s.id === e.target.value);
              if (spell) onSelectSpell(spell);
              resetChamber();
            }}
            className="text-xs p-1.5 px-3 rounded-lg border bg-black/10 dark:bg-white/10 border-black/10 dark:border-white/15 outline-none font-bold"
          >
            {SPELLS_DATA.map((spell) => (
              <option key={spell.id} value={spell.id} className="text-black">
                {spell.name} ({spell.type})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main active gesture zone */}
      <div className="relative border-2 border-dashed border-slate-300/40 rounded-xl overflow-hidden h-[340px] bg-black/40 dark:bg-black/60 shadow-inner group">
        <canvas
          ref={canvasRef}
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
          className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
        />

        {/* Selected spell guide icon and pattern info inside canvas margin */}
        <div className="absolute top-4 left-4 p-3 bg-black/70 backdrop-blur-md rounded-lg pointer-events-none text-white max-w-xs z-10 border border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: activeSpell.sparkleColor }} />
            <span className="text-sm font-bold font-serif">{activeSpell.name}</span>
          </div>
          <p className="text-[10px] opacity-75 mt-1">
            <strong>Gesture:</strong> {activeSpell.wandMovement}
          </p>
        </div>

        {/* House Points HUD */}
        <div className="absolute top-4 right-4 p-2 bg-black/70 backdrop-blur-md rounded-lg pointer-events-none text-amber-400 font-mono text-xs z-10 border border-white/10 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-amber-500" />
          <span>House Points: +{housePoints}</span>
        </div>

        {/* Success Splash Screen Overlay */}
        {castSuccess && magicScore && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-black/85 backdrop-blur-sm z-20 transition-all text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform scale-110 mb-3" style={{ backgroundColor: `${activeSpell.sparkleColor}22`, border: `2px solid ${activeSpell.sparkleColor}` }}>
              <Sparkles className="w-8 h-8 font-black animate-pulse" style={{ color: activeSpell.sparkleColor }} />
            </div>

            <span className="text-xs uppercase font-mono text-emerald-400 tracking-widest font-black animate-bounce mb-1">
              Spell Cast Successfully!
            </span>
            <h4 className="text-3xl font-black font-serif text-white mb-1">
              {activeSpell.name}!
            </h4>
            <p className="text-sm italic text-slate-300 font-mono">
              "{activeSpell.pronunciation}"
            </p>

            <div className="my-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-white tracking-wide">
              Wizarding Potency: <span className="text-amber-400 font-mono font-black">{magicScore}%</span>
            </div>

            <p className="text-xs text-slate-300 max-w-md mx-auto mb-4 italic">
              "{getResultFeedback(magicScore)}"
            </p>

            <div className="flex gap-2">
              <button
                onClick={triggerVoiceSpoken}
                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Hear Incantation</span>
              </button>
              <button
                onClick={resetChamber}
                className="px-4 py-1.5 rounded-lg text-xs font-black bg-amber-500 hover:bg-amber-600 text-black flex items-center gap-1.5 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Recast Spell</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2 text-xs opacity-75">
          <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeSpell.sparkleColor }} />
          <span>Spell Spark: {activeSpell.type} (Difficult: {activeSpell.difficulty})</span>
        </div>
        <button
          onClick={resetChamber}
          className="text-xs font-semibold flex items-center gap-1.5 py-1 px-3.5 rounded-lg bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Platform</span>
        </button>
      </div>
    </div>
  );
}
