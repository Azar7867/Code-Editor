import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Wrench, Zap, Layers, Paintbrush, Upload, Shield } from 'lucide-react';

const features = [
  { icon: <Wrench className="w-8 h-8" />, title: '20+ Text Tools', desc: 'Transform, clean, extract in seconds' },
  { icon: <Zap className="w-8 h-8" />, title: 'Blazing Fast', desc: 'All processing runs locally, zero delay' },
  { icon: <Layers className="w-8 h-8" />, title: 'Multi-Tab Editor', desc: 'Work on multiple files simultaneously' },
  { icon: <Paintbrush className="w-8 h-8" />, title: 'Code Beautifier', desc: 'Format JS, HTML, CSS, JSON perfectly' },
  { icon: <Upload className="w-8 h-8" />, title: 'Export Anywhere', desc: 'TXT, JSON, JS — download in one click' },
  { icon: <Shield className="w-8 h-8" />, title: '100% Private', desc: 'Nothing ever leaves your browser' },
];

export const FeatureCards = () => {
  return (
    <section className="py-24 bg-bg-primary relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">Powerful tools at your fingertips</h2>
          <p className="text-text-muted max-w-2xl mx-auto">Everything you need to manipulate text and code, all in one place. Built for speed and efficiency.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card tilt className="h-full flex flex-col items-center text-center p-8 group">
                <div className="w-16 h-16 rounded-2xl bg-bg-elevated flex items-center justify-center mb-6 text-accent-cyan group-hover:scale-110 group-hover:text-white group-hover:bg-accent-cyan transition-all duration-300 shadow-sm group-hover:shadow-[0_0_20px_rgba(0,217,255,0.4)]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3 text-text-primary">{feature.title}</h3>
                <p className="text-text-muted leading-relaxed">{feature.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
