import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, CheckCircle2, HelpCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import AnimatedTreeVisualization from './AnimatedTreeVisualization';

const InteractiveDecisionMaker = ({ scenario }) => {
  const [currentNode, setCurrentNode] = useState(null);
  const [decisionPath, setDecisionPath] = useState([]);
  const [revealedTree, setRevealedTree] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);

  useEffect(() => {
    resetJourney();
  }, [scenario]);

  const resetJourney = () => {
    setCurrentNode(scenario.tree);
    setDecisionPath([scenario.tree]);
    setRevealedTree({
      ...scenario.tree,
      children: undefined // Hide children initially
    });
    setIsComplete(false);
    setSelectedBranch(null);
  };

  const makeDecision = (childNode, branchIndex) => {
    setSelectedBranch(branchIndex);
    
    setTimeout(() => {
      const newPath = [...decisionPath, childNode];
      setDecisionPath(newPath);
      setCurrentNode(childNode);
      
      // Expand the tree to show the selected branch
      const expandTree = (node, targetId) => {
        if (node.id === currentNode.id) {
          // Found the node - reveal its children
          const revealedChildren = currentNode.children.map((child, idx) => {
            if (idx === branchIndex) {
              // This is the selected branch - keep it explorable
              return {
                ...child,
                children: child.children ? undefined : child.children // Hide grandchildren for now
              };
            }
            return {
              ...child,
              children: undefined,
              inactive: true // Mark other branches as inactive
            };
          });
          return {
            ...node,
            children: revealedChildren
          };
        }
        
        if (node.children) {
          return {
            ...node,
            children: node.children.map(child => expandTree(child, targetId))
          };
        }
        
        return node;
      };
      
      setRevealedTree(prev => expandTree(prev, currentNode.id));
      
      // Check if we reached a leaf node
      if (!childNode.children || childNode.children.length === 0) {
        setIsComplete(true);
      }
      
      setSelectedBranch(null);
    }, 300);
  };

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Decision Journey</span>
            <span className="text-sm text-muted-foreground">
              Step {decisionPath.length} {isComplete && '(Complete!)'}
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {decisionPath.map((node, idx) => (
              <React.Fragment key={node.id}>
                <Badge 
                  variant={node.type === 'leaf' ? 'leaf' : 'decision'}
                  className="text-xs"
                >
                  {node.name}
                </Badge>
                {idx < decisionPath.length - 1 && (
                  <span className="text-muted-foreground">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tree Visualization */}
        <div className="lg:col-span-2">
          <AnimatedTreeVisualization
            treeData={revealedTree}
            activePath={decisionPath.map(n => n.id)}
            highlightNodeId={currentNode?.id}
          />
        </div>

        {/* Decision Panel */}
        <div className="space-y-4">
          {!isComplete ? (
            <Card className="border-primary/30">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <HelpCircle className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Current Question</CardTitle>
                </div>
                <CardDescription className="text-base font-medium text-foreground">
                  {currentNode?.name}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentNode?.children && currentNode.children.length > 0 ? (
                  <>
                    <p className="text-sm text-muted-foreground mb-3">
                      Choose an option to continue:
                    </p>
                    <div className="space-y-2">
                      {currentNode.children.map((child, idx) => (
                        <motion.div
                          key={child.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <Button
                            variant={selectedBranch === idx ? 'glow' : 'outline'}
                            className="w-full justify-start h-auto py-3 px-4"
                            onClick={() => makeDecision(child, idx)}
                            disabled={selectedBranch !== null}
                          >
                            <div className="text-left flex-1">
                              <div className="font-semibold">{child.condition || child.name}</div>
                              {child.type === 'leaf' && child.result && (
                                <div className="text-xs opacity-70 mt-1">
                                  {child.result}
                                </div>
                              )}
                            </div>
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="p-4 rounded-lg bg-muted text-center">
                    <p className="text-sm text-muted-foreground">
                      Loading next options...
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="border-success bg-success/5">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-6 h-6 text-success" />
                    <CardTitle className="text-xl">Decision Reached!</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-card">
                    <p className="font-semibold text-lg mb-2">{currentNode?.name}</p>
                    {currentNode?.result && (
                      <p className="text-muted-foreground">{currentNode.result}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Your Journey:</p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      {decisionPath.slice(0, -1).map((node, idx) => (
                        <div key={node.id}>
                          {idx + 1}. {node.name} → {decisionPath[idx + 1]?.condition}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Actions */}
          <Card>
            <CardContent className="p-4">
              <Button
                variant="outline"
                className="w-full"
                onClick={resetJourney}
              >
                <RotateCcw className="w-4 h-4" />
                Start Over
              </Button>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <h4 className="text-sm font-semibold mb-2">💡 How It Works</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Tree grows as you make choices</li>
                <li>• Blue nodes = decision points</li>
                <li>• Green nodes = final outcomes</li>
                <li>• Watch the path highlight in real-time</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDecisionMaker;