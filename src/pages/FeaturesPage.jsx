import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { FeatureCards } from '../components/home/FeatureCards';
import { motion } from 'framer-motion';
import { Zap, Shield, Wand2, Layers, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const FeaturesPage = () => {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-heading font-bold mb-4"
            >
              Every Tool You Need. <span className="text-gradient">Period.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-text-muted max-w-2xl mx-auto"
            >
              CodeForge is a comprehensive suite of text and code utilities designed for modern workflows.
            </motion.p>
          </div>

          <FeatureCards />

          <div className="mt-24 mb-24">
            <h2 className="text-3xl font-heading font-bold text-center mb-12">How We Compare</h2>
            <div className="overflow-x-auto glass-panel rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-4 px-6 font-semibold text-text-muted">Feature</th>
                    <th className="py-4 px-6 font-semibold text-accent-cyan bg-accent-cyan/5">CodeForge</th>
                    <th className="py-4 px-6 font-semibold text-text-muted">Generic Online Tools</th>
                    <th className="py-4 px-6 font-semibold text-text-muted">Desktop Editors</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Zero Installation', true, true, false],
                    ['100% Privacy (Local)', true, false, true],
                    ['Instant Load Time', true, false, false],
                    ['Multi-tab Support', true, false, true],
                    ['Modern UI/UX', true, false, false],
                  ].map(([feature, cf, generic, desktop], i) => (
                    <tr key={i} className="border-b border-border/50 hover:bg-bg-surface/50 transition-colors">
                      <td className="py-4 px-6 font-medium">{feature}</td>
                      <td className="py-4 px-6 bg-accent-cyan/5 text-center">
                        {cf ? <CheckCircle2 className="w-5 h-5 text-accent-cyan inline" /> : '-'}
                      </td>
                      <td className="py-4 px-6 text-center text-text-muted text-sm">
                        {generic ? <CheckCircle2 className="w-5 h-5 text-text-muted inline" /> : '-'}
                      </td>
                      <td className="py-4 px-6 text-center text-text-muted text-sm">
                        {desktop ? <CheckCircle2 className="w-5 h-5 text-text-muted inline" /> : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-heading font-bold mb-6">Ready to see it in action?</h2>
            <Link to="/editor">
              <Button className="px-8 py-4 text-lg">
                <Zap className="w-5 h-5 mr-2" />
                Open CodeForge Editor
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default FeaturesPage;
