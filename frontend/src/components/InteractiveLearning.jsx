import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Apple, Car, CreditCard, BookOpen } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import InteractiveDecisionMaker from './InteractiveDecisionMaker';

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
    }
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
    }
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
    }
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
    }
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
    }
  }
];

const InteractiveLearning = () => {
  const [activeTab, setActiveTab] = useState('weather');
  const currentScenario = scenarios.find(s => s.id === activeTab);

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
            Interactive <span className="text-gradient">Decision Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch the tree grow level by level as you make decisions. The ultimate interactive learning experience!
          </p>
        </motion.div>

        {/* Scenarios */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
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
              <InteractiveDecisionMaker scenario={currentScenario} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default InteractiveLearning;