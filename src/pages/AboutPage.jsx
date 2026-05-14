import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { motion } from 'framer-motion';
import { Shield, Zap, Code, Heart } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-heading font-bold mb-6"
            >
              Built for <span className="text-gradient">Developers</span>.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-text-muted leading-relaxed"
            >
              CodeForge was born out of frustration with existing online tools that are either too simple, cluttered with ads, or send your sensitive data to remote servers. We wanted something better.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="flex flex-col items-center text-center">
              <Shield className="w-12 h-12 text-success mb-4" />
              <h3 className="text-xl font-bold mb-2">100% Privacy</h3>
              <p className="text-text-muted">
                Everything happens in your browser. We don't have servers. We don't have databases. Your code never leaves your machine.
              </p>
            </Card>
            <Card className="flex flex-col items-center text-center">
              <Zap className="w-12 h-12 text-accent-amber mb-4" />
              <h3 className="text-xl font-bold mb-2">Zero Latency</h3>
              <p className="text-text-muted">
                By processing everything locally using JavaScript, operations that would normally require an API call happen instantly.
              </p>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-heading font-bold mb-8 text-center">Tech Stack</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons', 'js-beautify'].map((tech) => (
                <div key={tech} className="px-4 py-2 rounded-full border border-border bg-bg-surface text-sm font-medium">
                  {tech}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-8 rounded-xl text-center">
            <Code className="w-12 h-12 text-accent-cyan mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Developed by</h2>
            <p className="text-xl font-heading text-gradient font-bold mb-4">
              Mohamed Azardeen
            </p>
            <p className="text-text-muted">
              Passionate about building high-performance, privacy-focused developer tools.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
