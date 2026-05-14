import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Paste', desc: 'Drop your file or paste text directly into the editor.' },
  { num: '02', title: 'Transform', desc: 'Apply tools from the panel to clean and format instantly.' },
  { num: '03', title: 'Export', desc: 'Copy the result or download as your preferred format.' }
];

export const HowItWorks = () => {
  return (
    <section className="py-24 bg-bg-surface relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary">As simple as 1-2-3</h2>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 hidden md:block" />
          <motion.div 
            className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-violet -translate-y-1/2 hidden md:block origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.4, duration: 0.6 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="w-16 h-16 rounded-full bg-bg-surface border-4 border-bg-elevated flex items-center justify-center font-heading font-bold text-xl text-text-primary shadow-[0_0_0_2px_rgba(0,217,255,0.3)] mb-6 z-10 bg-gradient-to-br from-bg-surface to-bg-elevated">
                  {step.num}
                </div>
                <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">{step.title}</h3>
                <p className="text-text-muted">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
