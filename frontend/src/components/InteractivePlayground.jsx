import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, PlayCircle, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import DecisionTreeVisualization from './DecisionTreeVisualization';

const InteractivePlayground = () => {
  const [customTree, setCustomTree] = useState({
    id: 'root',
    name: 'Start Here',
    type: 'decision',
    children: []
  });

  const [isSimulating, setIsSimulating] = useState(false);
  const [currentStep, setCurrentStep] = useState(null);
  const [simulationPath, setSimulationPath] = useState([]);

  // Predefined templates
  const templates = [
    {
      name: 'Weekend Plans',
      tree: {
        id: 'root',
        name: 'Tired?',
        type: 'decision',
        children: [
          {
            id: 'yes-tired',
            name: 'Rest at Home',
            type: 'leaf',
            condition: 'Yes',
            result: 'Relax and recharge'
          },
          {
            id: 'no-tired',
            name: 'Budget?',
            type: 'decision',
            condition: 'No',
            children: [
              {
                id: 'low',
                name: 'Park Visit',
                type: 'leaf',
                condition: 'Low',
                result: 'Enjoy nature for free'
              },
              {
                id: 'high',
                name: 'Restaurant',
                type: 'leaf',
                condition: 'High',
                result: 'Treat yourself out'
              }
            ]
          }
        ]
      }
    },
    {
      name: 'Morning Routine',
      tree: {
        id: 'root',
        name: 'Time Available?',
        type: 'decision',
        children: [
          {
            id: 'lots',
            name: 'Full Workout',
            type: 'leaf',
            condition: '> 1 hour',
            result: 'Exercise and healthy breakfast'
          },
          {
            id: 'some',
            name: 'Quick Exercise',
            type: 'leaf',
            condition: '30-60 min',
            result: '15 min workout + shower'
          },
          {
            id: 'rushed',
            name: 'Grab & Go',
            type: 'leaf',
            condition: '< 30 min',
            result: 'Quick wash and breakfast bar'
          }
        ]
      }
    },
    {
      name: 'Dinner Choice',
      tree: {
        id: 'root',
        name: 'Hungry Level?',
        type: 'decision',
        children: [
          {
            id: 'very',
            name: 'Order Food',
            type: 'leaf',
            condition: 'Very Hungry',
            result: 'Fast delivery, satisfy hunger quick'
          },
          {
            id: 'moderate',
            name: 'Energy?',
            type: 'decision',
            condition: 'Moderately',
            children: [
              {
                id: 'high-energy',
                name: 'Cook',
                type: 'leaf',
                condition: 'High',
                result: 'Prepare fresh healthy meal'
              },
              {
                id: 'low-energy',
                name: 'Snack',
                type: 'leaf',
                condition: 'Low',
                result: 'Light snack and rest'
              }
            ]
          }
        ]
      }
    }
  ];

  const loadTemplate = (template) => {
    setCustomTree(template.tree);
    setIsSimulating(false);
    setCurrentStep(null);
    setSimulationPath([]);
  };

  const resetTree = () => {
    setCustomTree({
      id: 'root',
      name: 'Start Here',
      type: 'decision',
      children: []
    });
    setIsSimulating(false);
    setCurrentStep(null);
    setSimulationPath([]);
  };

  const simulateDecision = () => {
    if (!customTree.children || customTree.children.length === 0) {
      return;
    }

    setIsSimulating(true);
    setCurrentStep(customTree.id);
    setSimulationPath([customTree.id]);

    // Simulate a random path through the tree
    const animate = (node, path = []) => {
      setTimeout(() => {
        if (node.children && node.children.length > 0) {
          const randomChild = node.children[Math.floor(Math.random() * node.children.length)];
          const newPath = [...path, randomChild.id];
          setCurrentStep(randomChild.id);
          setSimulationPath(newPath);
          animate(randomChild, newPath);
        } else {
          setTimeout(() => {
            setIsSimulating(false);
          }, 1500);
        }
      }, 1200);
    };

    animate(customTree, [customTree.id]);
  };

  return (
    <section className="py-20 px-4 bg-muted/30">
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
            Interactive <span className="text-gradient">Playground</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Load a template and watch how decisions flow through the tree in real-time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="space-y-6">
            {/* Templates */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Load Template</CardTitle>
                <CardDescription>Start with a pre-built scenario</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {templates.map((template, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => loadTemplate(template)}
                  >
                    {template.name}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Actions</CardTitle>
                <CardDescription>Simulate or reset the tree</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="glow"
                  className="w-full"
                  onClick={simulateDecision}
                  disabled={isSimulating || !customTree.children || customTree.children.length === 0}
                >
                  <PlayCircle className="w-4 h-4" />
                  {isSimulating ? 'Simulating...' : 'Simulate Decision'}
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={resetTree}
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Tree
                </Button>
              </CardContent>
            </Card>

            {/* Status */}
            {isSimulating && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className="border-primary bg-primary/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      Simulation Running
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Watch the tree as it makes decisions. The highlighted node shows the current position.
                    </p>
                    <div className="mt-3">
                      <Badge variant="secondary">Step {simulationPath.length}</Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Visualization */}
          <div className="lg:col-span-2">
            <DecisionTreeVisualization
              treeData={customTree}
              activeNodeId={currentStep}
              animationSpeed={600}
            />

            {(!customTree.children || customTree.children.length === 0) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-8 bg-card border-2 border-dashed border-border rounded-xl text-center"
              >
                <div className="max-w-md mx-auto space-y-4">
                  <div className="text-4xl">🌳</div>
                  <h3 className="text-xl font-display font-semibold">Load a Template</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose a template from the left panel to get started. You'll see the decision tree
                    come to life with interactive nodes.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Learning callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <CardContent className="p-8">
              <div className="max-w-3xl mx-auto space-y-4">
                <h3 className="text-2xl font-display font-bold text-center">💡 Key Takeaway</h3>
                <p className="text-center text-muted-foreground leading-relaxed">
                  Decision trees make choices by asking questions at each node. Blue circles are decision nodes
                  (asking questions), and green circles are leaf nodes (final answers). Each path from root to
                  leaf represents a unique decision-making journey!
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractivePlayground;
