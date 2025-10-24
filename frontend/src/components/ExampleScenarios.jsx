import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Apple, Car, CreditCard, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import DecisionTreeVisualization from './DecisionTreeVisualization';

const scenarios = [
  {
    id: 'weather',
    name: 'Weather Activity',
    icon: Cloud,
    description: 'Decide what activity to do based on weather conditions',
    color: 'text-secondary',
    tree: {
      id: 'root',
      name: 'Weather?',
      type: 'decision',
      children: [
        {
          id: 'sunny',
          name: 'Go Outside',
          type: 'leaf',
          condition: 'Sunny',
          result: 'Perfect day for a walk, cycling, or picnic!'
        },
        {
          id: 'rainy',
          name: 'Temperature?',
          type: 'decision',
          condition: 'Rainy',
          children: [
            {
              id: 'warm',
              name: 'Indoor Gym',
              type: 'leaf',
              condition: 'Warm',
              result: 'Stay active with indoor workout'
            },
            {
              id: 'cold',
              name: 'Stay Home',
              type: 'leaf',
              condition: 'Cold',
              result: 'Perfect weather for reading or movies'
            }
          ]
        },
        {
          id: 'cloudy',
          name: 'Wind?',
          type: 'decision',
          condition: 'Cloudy',
          children: [
            {
              id: 'windy',
              name: 'Go Cafe',
              type: 'leaf',
              condition: 'Windy',
              result: 'Nice day for coffee and indoor activities'
            },
            {
              id: 'calm',
              name: 'Light Walk',
              type: 'leaf',
              condition: 'Calm',
              result: 'Great for a relaxing outdoor stroll'
            }
          ]
        }
      ]
    },
    explanation: [
      'The root node asks about weather condition',
      'Each branch represents a different weather state',
      'Decision nodes (blue) ask additional questions',
      'Leaf nodes (green) give final recommendations'
    ]
  },
  {
    id: 'fruit',
    name: 'Fruit Selection',
    icon: Apple,
    description: 'Choose the best fruit based on preferences',
    color: 'text-primary',
    tree: {
      id: 'root',
      name: 'Prefer Sweet?',
      type: 'decision',
      children: [
        {
          id: 'yes-sweet',
          name: 'Texture?',
          type: 'decision',
          condition: 'Yes',
          children: [
            {
              id: 'soft',
              name: 'Banana',
              type: 'leaf',
              condition: 'Soft',
              result: 'Sweet and soft - perfect banana!'
            },
            {
              id: 'crunchy',
              name: 'Apple',
              type: 'leaf',
              condition: 'Crunchy',
              result: 'Sweet and crunchy - fresh apple!'
            }
          ]
        },
        {
          id: 'no-sweet',
          name: 'Color?',
          type: 'decision',
          condition: 'No',
          children: [
            {
              id: 'green',
              name: 'Lime',
              type: 'leaf',
              condition: 'Green',
              result: 'Tangy and refreshing lime'
            },
            {
              id: 'orange',
              name: 'Orange',
              type: 'leaf',
              condition: 'Orange',
              result: 'Citrus burst of flavor!'
            }
          ]
        }
      ]
    },
    explanation: [
      'First split: Do you prefer sweet fruits?',
      'Second level asks about texture or color',
      'Each path leads to a specific fruit recommendation',
      'This shows how multiple features create decisions'
    ]
  },
  {
    id: 'transport',
    name: 'Transportation',
    icon: Car,
    description: 'Pick the best way to travel based on distance and time',
    color: 'text-accent',
    tree: {
      id: 'root',
      name: 'Distance?',
      type: 'decision',
      children: [
        {
          id: 'short',
          name: 'Walk',
          type: 'leaf',
          condition: '< 1km',
          result: 'Walking is healthy and eco-friendly'
        },
        {
          id: 'medium',
          name: 'Rush Hour?',
          type: 'decision',
          condition: '1-10km',
          children: [
            {
              id: 'rush',
              name: 'Metro',
              type: 'leaf',
              condition: 'Yes',
              result: 'Metro avoids traffic congestion'
            },
            {
              id: 'no-rush',
              name: 'Car',
              type: 'leaf',
              condition: 'No',
              result: 'Drive comfortably without traffic'
            }
          ]
        },
        {
          id: 'long',
          name: 'Flight',
          type: 'leaf',
          condition: '> 10km',
          result: 'Long distance requires flight or train'
        }
      ]
    },
    explanation: [
      'Distance is the primary splitting criterion',
      'For medium distances, time of day matters',
      'Each leaf provides the optimal transport mode',
      'Real-world decisions often have multiple factors'
    ]
  },
  {
    id: 'shopping',
    name: 'Shopping Decision',
    icon: CreditCard,
    description: 'Should you buy that item? Let the tree decide!',
    color: 'text-primary',
    tree: {
      id: 'root',
      name: 'Need It?',
      type: 'decision',
      children: [
        {
          id: 'yes-need',
          name: 'Budget?',
          type: 'decision',
          condition: 'Yes',
          children: [
            {
              id: 'affordable',
              name: 'Buy Now',
              type: 'leaf',
              condition: 'Affordable',
              result: 'You need it and can afford it - go ahead!'
            },
            {
              id: 'expensive',
              name: 'Save & Wait',
              type: 'leaf',
              condition: 'Expensive',
              result: 'Start saving for this essential item'
            }
          ]
        },
        {
          id: 'no-need',
          name: 'On Sale?',
          type: 'decision',
          condition: 'No',
          children: [
            {
              id: 'sale',
              name: 'Maybe Later',
              type: 'leaf',
              condition: 'Yes',
              result: 'Good deal but not essential - think twice'
            },
            {
              id: 'no-sale',
              name: "Don't Buy",
              type: 'leaf',
              condition: 'No',
              result: 'Not needed and not discounted - skip it'
            }
          ]
        }
      ]
    },
    explanation: [
      'Need vs. Want is the first question',
      'Budget considerations come second',
      'Even "wants" can be okay if the price is right',
      'This tree helps make rational shopping decisions'
    ]
  },
  {
    id: 'study',
    name: 'Study Method',
    icon: BookOpen,
    description: 'Find the best way to study for your exam',
    color: 'text-secondary',
    tree: {
      id: 'root',
      name: 'Days Left?',
      type: 'decision',
      children: [
        {
          id: 'many',
          name: 'Subject?',
          type: 'decision',
          condition: '> 7 days',
          children: [
            {
              id: 'math',
              name: 'Practice Daily',
              type: 'leaf',
              condition: 'Math/Logic',
              result: 'Solve problems every day - build muscle memory'
            },
            {
              id: 'theory',
              name: 'Read & Summarize',
              type: 'leaf',
              condition: 'Theory',
              result: 'Read chapters and create summary notes'
            }
          ]
        },
        {
          id: 'few',
          name: 'Focus Points',
          type: 'leaf',
          condition: '3-7 days',
          result: 'Focus on important topics and past papers'
        },
        {
          id: 'urgent',
          name: 'Cram Mode',
          type: 'leaf',
          condition: '< 3 days',
          result: 'Review summaries and practice key concepts'
        }
      ]
    },
    explanation: [
      'Time available is the critical factor',
      'With more time, we can be strategic about method',
      'Subject type influences the learning approach',
      'Less time means focusing on high-impact activities'
    ]
  }
];

const ExampleScenarios = () => {
  const [activeTab, setActiveTab] = useState('weather');
  const [selectedNode, setSelectedNode] = useState(null);
  const [currentPath, setCurrentPath] = useState([]);

  const currentScenario = scenarios.find(s => s.id === activeTab);

  const handleNodeClick = (node) => {
    setSelectedNode(node);
    // Build path from root to clicked node
    const path = [];
    let current = node;
    while (current) {
      path.unshift(current.name);
      // This is simplified - in a real app, track parent references
      current = null;
    }
    setCurrentPath(path);
  };

  const resetSelection = () => {
    setSelectedNode(null);
    setCurrentPath([]);
  };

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
            Explore <span className="text-gradient">Full Trees</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See complete decision trees at once. Click nodes to explore the entire structure.
          </p>
        </motion.div>

        {/* Scenarios */}
        <Tabs value={activeTab} onValueChange={(value) => {
          setActiveTab(value);
          resetSelection();
        }}>
          <TabsList className="w-full flex flex-wrap justify-center mb-8">
            {scenarios.map((scenario) => {
              const Icon = scenario.icon;
              return (
                <TabsTrigger key={scenario.id} value={scenario.id} className="gap-2">
                  <Icon className={`w-4 h-4 ${scenario.color}`} />
                  <span className="hidden sm:inline">{scenario.name}</span>
                  <span className="sm:hidden">{scenario.name.split(' ')[0]}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {scenarios.map((scenario) => (
            <TabsContent key={scenario.id} value={scenario.id}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Visualization */}
                <div className="lg:col-span-2">
                  <DecisionTreeVisualization
                    treeData={scenario.tree}
                    activeNodeId={selectedNode?.id}
                    onNodeClick={handleNodeClick}
                    animationSpeed={800}
                  />
                </div>

                {/* Info panel */}
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        {React.createElement(scenario.icon, {
                          className: `w-8 h-8 ${scenario.color}`
                        })}
                        <CardTitle className="text-xl">{scenario.name}</CardTitle>
                      </div>
                      <CardDescription>{scenario.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {selectedNode ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold font-display">Selected Node</h4>
                            <Button size="sm" variant="ghost" onClick={resetSelection}>
                              Clear
                            </Button>
                          </div>
                          <div className="p-3 rounded-lg bg-muted space-y-2">
                            <p className="font-medium">{selectedNode.name}</p>
                            <Badge variant={selectedNode.type === 'decision' ? 'decision' : 'leaf'}>
                              {selectedNode.type === 'decision' ? 'Decision Node' : 'Leaf Node'}
                            </Badge>
                            {selectedNode.result && (
                              <p className="text-sm text-muted-foreground mt-2">
                                {selectedNode.result}
                              </p>
                            )}
                            {selectedNode.condition && (
                              <p className="text-sm">
                                <span className="font-medium">Condition:</span> {selectedNode.condition}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      ) : (
                        <div className="space-y-3">
                          <h4 className="font-semibold font-display">How It Works</h4>
                          <ul className="space-y-2">
                            {scenario.explanation.map((point, idx) => (
                              <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-primary font-bold mt-0.5">•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Legend */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Legend</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-node-decision border-2 border-background" />
                        <span className="text-sm">Decision Node</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-node-leaf border-2 border-background" />
                        <span className="text-sm">Leaf/Result Node</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-node-highlight border-2 border-primary" />
                        <span className="text-sm">Active Selection</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ExampleScenarios;
