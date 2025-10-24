import React from 'react';
import { motion } from 'framer-motion';
import { Brain, TreeDeciduous, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const Hero = ({ onGetStarted }) => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
      
      {/* Animated circles */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container relative z-10 mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Icon decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center gap-4 mb-6"
          >
            <div className="p-4 bg-primary/10 rounded-2xl">
              <Brain className="w-10 h-10 text-primary" />
            </div>
            <Sparkles className="w-8 h-8 text-secondary animate-pulse" />
            <div className="p-4 bg-secondary/10 rounded-2xl">
              <TreeDeciduous className="w-10 h-10 text-secondary" />
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold font-display leading-tight"
          >
            Learn{' '}
            <span className="text-gradient">Decision Trees</span>
            <br />
            Through Interaction
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Master machine learning concepts through beautiful, interactive visualizations.
            No theory overload—just intuitive, real-life scenarios that make decision trees click.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8"
          >
            <Button
              size="xl"
              variant="glow"
              onClick={onGetStarted}
              className="group"
            >
              Start Learning
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Button>
            
            <Button
              size="xl"
              variant="outline"
              onClick={onGetStarted}
            >
              Explore Examples
              <TreeDeciduous className="w-5 h-5" />
            </Button>
          </motion.div>

          {/* Stats or features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto"
          >
            {[
              { label: 'Interactive Scenarios', value: '5+' },
              { label: 'Visual Learning', value: '100%' },
              { label: 'Theory Required', value: '0%' },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border shadow-soft hover:shadow-medium transition-shadow"
              >
                <div className="text-3xl font-bold font-display text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
