import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Zap, Sparkles } from 'lucide-react';

export const HeroSection = () => {
  const canvasRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const fullText = "Forge Your Code.";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 80);
    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 2 + 1
      });
    }

    let animationFrameId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 217, 255, 0.6)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 217, 255, ${(1 - dist / 120) * 0.3})`;
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-primary to-bg-surface z-0" />
      <div className="absolute inset-0 animate-gradientShift z-0 opacity-30" style={{ background: 'conic-gradient(from 90deg at 50% 50%, #00d9ff1a, #7c3aed1a, #f59e0b1a, #00d9ff1a)' }} />
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-50 pointer-events-none" />
      
      <svg className="absolute inset-0 z-0 opacity-[0.03] w-full h-full pointer-events-none">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" stitchTiles="stitch"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
      </svg>

      <div className="absolute inset-0 flex items-center justify-center z-0 perspective-[1000px] pointer-events-none opacity-20 hidden md:flex">
        <div className="relative w-64 h-64 animate-rotateCube preserve-3d">
          {['front', 'back', 'left', 'right', 'top', 'bottom'].map((face, index) => (
            <div key={face} className={`absolute inset-0 border border-accent-cyan/40 bg-accent-cyan/[0.03] flex items-center justify-center backdrop-blur-sm ${
              face === 'front' ? 'transform translate-z-[128px]' :
              face === 'back' ? 'transform -translate-z-[128px] rotate-y-[180deg]' :
              face === 'left' ? 'transform -translate-x-[128px] rotate-y-[-90deg]' :
              face === 'right' ? 'transform translate-x-[128px] rotate-y-[90deg]' :
              face === 'top' ? 'transform -translate-y-[128px] rotate-x-[90deg]' :
              'transform translate-y-[128px] rotate-x-[-90deg]'
            }`} style={{ backgroundImage: 'linear-gradient(rgba(0,217,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-border bg-bg-surface/50 backdrop-blur-sm mb-8 animate-shimmer"
        >
          <Sparkles className="w-4 h-4 text-accent-violet" />
          <span className="text-sm font-medium">✦ Developer Tool · Free Forever</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4 tracking-tight leading-tight">
          <span className="block text-text-primary">{typedText}<span className="animate-blink inline-block w-[3px] h-[1em] bg-text-primary ml-1 align-middle"></span></span>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="block text-gradient mt-2"
          >
            Command Your Text.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10"
        >
          The most powerful browser-based text & code transformation platform. Paste. Clean. Transform. Export.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Link to="/editor">
            <Button className="px-8 py-4 text-lg h-auto relative overflow-hidden group">
              <span className="relative z-10 flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Start Editing Free
              </span>
              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-md" />
            </Button>
          </Link>
          <Link to="/features">
            <Button variant="ghost" className="px-8 py-4 text-lg h-auto">
              ◎ View Features
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.5, duration: 0.5 }}
          className="absolute bottom-10 right-10 glass-panel px-4 py-2 rounded-full animate-float hidden lg:block border border-accent-cyan/30 shadow-[0_0_15px_rgba(0,217,255,0.2)]"
        >
          <span className="text-sm font-medium text-text-primary">20+ Transformation Tools</span>
        </motion.div>
      </div>
    </section>
  );
};
