import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/10 via-bg-surface to-accent-violet/10" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-3xl p-12 border border-border/50 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-cyan to-accent-violet" />
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-6">
            Ready to transform your workflow?
          </h2>
          <p className="text-xl text-text-muted mb-10 max-w-2xl mx-auto">
            Stop switching between dozen different tabs for basic text operations. Do it all in CodeForge.
          </p>
          
          <Link to="/editor">
            <button className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-300 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-violet hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] overflow-hidden group">
              <span className="absolute inset-0 w-full h-full bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <span className="relative z-10 flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Open Editor — It's Free
              </span>
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
