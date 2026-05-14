import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex flex-col space-y-4">
            <Link to="/" className="flex items-center space-x-2 group">
              <Zap className="w-6 h-6 text-accent-cyan" />
              <span className="font-heading font-bold text-xl tracking-tight">
                CodeForge
              </span>
            </Link>
            <p className="text-text-muted text-sm max-w-xs">
              Made by Mohamed Azardeen
            </p>
          </div>

          <div className="flex flex-col space-y-4">
            <h4 className="font-heading font-semibold text-text-primary">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              {['Home', 'Editor', 'Features', 'About'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="text-text-muted text-sm hover:text-accent-cyan hover:translate-x-1 transition-all duration-300 w-fit"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col space-y-4">
            <h4 className="font-heading font-semibold text-text-primary">Tools</h4>
            <nav className="flex flex-col space-y-2">
              {['Format Code', 'Transform Case', 'Minify JSON', 'Extract Data'].map((item) => (
                <Link
                  key={item}
                  to="/editor"
                  className="text-text-muted text-sm hover:text-accent-violet hover:translate-x-1 transition-all duration-300 w-fit"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>
          
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} CodeForge · Developed by Mohamed Azardeen · Privacy First</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-accent-cyan transition-colors">GitHub</a>
            <a href="#" className="hover:text-accent-cyan transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
