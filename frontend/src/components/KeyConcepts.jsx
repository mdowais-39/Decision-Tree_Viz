import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Layers, Target, Zap, TrendingUp, Shield } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const concepts = [
  {
    icon: GitBranch,
    title: 'Decision Nodes',
    description: 'Blue circles that ask questions and split the data into branches',
    color: 'text-secondary',
    example: '"Is it rainy?" or "Is distance > 5km?"'
  },
  {
    icon: Target,
    title: 'Leaf Nodes',
    description: 'Green circles at the end that give you the final decision or prediction',
    color: 'text-accent',
    example: '"Go to the park" or "Take the metro"'
  },
  {
    icon: Layers,
    title: 'Tree Depth',
    description: 'How many questions the tree asks before reaching a decision',
    color: 'text-primary',
    example: 'Simple tree: 2 levels, Complex: 5+ levels'
  },
  {
    icon: Zap,
    title: 'Splitting',
    description: 'How the tree divides data based on feature values at each node',
    color: 'text-secondary',
    example: 'Split on "temperature < 20°C" or "age >= 18"'
  },
  {
    icon: TrendingUp,
    title: 'Feature Importance',
    description: 'Some questions matter more than others in making good decisions',
    color: 'text-primary',
    example: 'Weather matters more than day of week for picnic'
  },
  {
    icon: Shield,
    title: 'Overfitting',
    description: 'When a tree is too specific to training examples and fails on new data',
    color: 'text-accent',
    example: 'A tree with 100 levels for 50 examples'
  }
];

const KeyConcepts = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display mb-4">
            Essential <span className="text-gradient">Concepts</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Understanding these fundamentals will help you master decision trees.
          </p>
        </motion.div>

        {/* Concepts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {concepts.map((concept, index) => {
            const Icon = concept.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col hover:shadow-large transition-shadow">
                  <CardHeader>
                    <div className="mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Icon className={`w-6 h-6 ${concept.color}`} />
                      </div>
                    </div>
                    <CardTitle className="text-xl">{concept.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {concept.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="p-3 rounded-lg bg-muted">
                      <p className="text-sm font-medium text-muted-foreground">
                        <span className="text-foreground">Example:</span> {concept.example}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Visual comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-br from-secondary/5 to-accent/5">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Decision Trees vs Other Models</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-3 p-6 rounded-lg bg-card">
                  <div className="text-3xl font-bold text-success">✓</div>
                  <h4 className="font-display font-semibold">Easy to Understand</h4>
                  <p className="text-sm text-muted-foreground">
                    You can visualize and explain every decision. No "black box" mystery!
                  </p>
                </div>
                
                <div className="text-center space-y-3 p-6 rounded-lg bg-card">
                  <div className="text-3xl font-bold text-success">✓</div>
                  <h4 className="font-display font-semibold">Handles Mixed Data</h4>
                  <p className="text-sm text-muted-foreground">
                    Works with numbers, categories, and even missing values naturally.
                  </p>
                </div>
                
                <div className="text-center space-y-3 p-6 rounded-lg bg-card">
                  <div className="text-3xl font-bold text-success">✓</div>
                  <h4 className="font-display font-semibold">Fast Predictions</h4>
                  <p className="text-sm text-muted-foreground">
                    Making a prediction is just following a path. Super quick!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default KeyConcepts;
