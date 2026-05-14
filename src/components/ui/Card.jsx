import React, { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

export const Card = ({ children, className = '', tilt = false, ...props }) => {
  const tiltRef = useRef(null);

  useEffect(() => {
    if (tilt && tiltRef.current) {
      VanillaTilt.init(tiltRef.current, {
        max: 10,
        speed: 400,
        glare: true,
        'max-glare': 0.1,
      });
    }
    return () => {
      if (tiltRef.current && tiltRef.current.vanillaTilt) {
        tiltRef.current.vanillaTilt.destroy();
      }
    };
  }, [tilt]);

  return (
    <div
      ref={tiltRef}
      className={`glass-panel rounded-xl p-6 relative group overflow-hidden ${className}`}
      {...props}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-[-1px] rounded-xl bg-gradient-to-br from-accent-cyan via-accent-violet to-accent-amber z-0" style={{ padding: '1px', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}></div>
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
