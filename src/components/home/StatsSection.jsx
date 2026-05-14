import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Counter = ({ from, to, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTime;
      const animateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        const currentCount = Math.floor(progress * (to - from) + from);
        setCount(currentCount);
        if (progress < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setCount(to);
        }
      };
      requestAnimationFrame(animateCount);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export const StatsSection = () => {
  return (
    <section className="py-12 border-y border-border bg-bg-surface/50 backdrop-blur-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center font-mono font-bold text-lg md:text-xl text-text-primary">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }}
            className="flex items-center space-x-2"
          >
            <span className="text-accent-cyan">[</span>
            <span><Counter from={0} to={20} suffix="+" /> Tools</span>
            <span className="text-accent-cyan">]</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center space-x-2"
          >
            <span className="text-accent-violet">[</span>
            <span><Counter from={100} to={0} duration={1} suffix="ms" /> Delay</span>
            <span className="text-accent-violet">]</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-2"
          >
            <span className="text-success">[</span>
            <span><Counter from={0} to={100} suffix="%" /> Private</span>
            <span className="text-success">]</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex items-center space-x-2"
          >
            <span className="text-accent-amber">[</span>
            <span>Works Offline</span>
            <span className="text-accent-amber">]</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
