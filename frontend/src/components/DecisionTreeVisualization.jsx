import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'framer-motion';
import { Badge } from './ui/badge';

const DecisionTreeVisualization = ({ treeData, activeNodeId, onNodeClick, animationSpeed = 1000 }) => {
  const svgRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const updateDimensions = () => {
      if (svgRef.current) {
        const containerWidth = svgRef.current.parentElement.offsetWidth;
        setDimensions({
          width: Math.max(600, containerWidth - 32),
          height: 600
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (!treeData || !svgRef.current) return;

    const { width, height } = dimensions;
    const margin = { top: 40, right: 90, bottom: 40, left: 90 };

    // Clear previous content
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const treeLayout = d3.tree()
      .size([width - margin.left - margin.right, height - margin.top - margin.bottom]);

    const root = d3.hierarchy(treeData);
    const treeNodes = treeLayout(root);

    // Add links with animation
    const links = svg.selectAll('.link')
      .data(treeNodes.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('stroke', (d) => {
        if (activeNodeId && (d.source.data.id === activeNodeId || d.target.data.id === activeNodeId)) {
          return 'hsl(var(--primary))';
        }
        return 'hsl(var(--border))';
      })
      .attr('stroke-width', (d) => {
        if (activeNodeId && (d.source.data.id === activeNodeId || d.target.data.id === activeNodeId)) {
          return 3;
        }
        return 2;
      })
      .attr('stroke-opacity', 0)
      .attr('d', d3.linkVertical()
        .x(d => d.x)
        .y(d => d.y));

    links.transition()
      .duration(animationSpeed)
      .attr('stroke-opacity', 0.6);

    // Add nodes
    const nodes = svg.selectAll('.node')
      .data(treeNodes.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x},${d.y})`)
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        if (onNodeClick) {
          onNodeClick(d.data);
        }
      });

    // Add circles for nodes
    nodes.append('circle')
      .attr('r', 0)
      .attr('fill', d => {
        if (activeNodeId === d.data.id) {
          return 'hsl(var(--node-highlight))';
        }
        return d.children || d._children ? 'hsl(var(--node-decision))' : 'hsl(var(--node-leaf))';
      })
      .attr('stroke', d => {
        if (activeNodeId === d.data.id) {
          return 'hsl(var(--primary))';
        }
        return 'hsl(var(--background))';
      })
      .attr('stroke-width', 3)
      .style('filter', d => activeNodeId === d.data.id ? 'drop-shadow(0 0 10px hsl(var(--primary)))' : 'none')
      .transition()
      .duration(animationSpeed)
      .attr('r', d => activeNodeId === d.data.id ? 32 : 24);

    // Add labels
    nodes.append('text')
      .attr('dy', -35)
      .attr('text-anchor', 'middle')
      .style('font-size', d => activeNodeId === d.data.id ? '14px' : '12px')
      .style('font-weight', d => activeNodeId === d.data.id ? '600' : '500')
      .style('fill', 'hsl(var(--foreground))')
      .style('opacity', 0)
      .text(d => d.data.name)
      .transition()
      .duration(animationSpeed)
      .style('opacity', 1);

    // Add condition labels on edges
    if (treeData.children) {
      svg.selectAll('.edge-label')
        .data(treeNodes.links())
        .enter()
        .append('text')
        .attr('class', 'edge-label')
        .attr('x', d => (d.source.x + d.target.x) / 2)
        .attr('y', d => (d.source.y + d.target.y) / 2 - 5)
        .attr('text-anchor', 'middle')
        .style('font-size', '11px')
        .style('font-weight', '500')
        .style('fill', 'hsl(var(--muted-foreground))')
        .style('opacity', 0)
        .text(d => d.target.data.condition || '')
        .transition()
        .duration(animationSpeed)
        .style('opacity', 1);
    }

  }, [treeData, activeNodeId, animationSpeed, dimensions]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full flex justify-center items-center bg-card rounded-xl shadow-medium p-4 overflow-hidden"
    >
      <svg ref={svgRef} className="w-full h-full" />
    </motion.div>
  );
};

export default DecisionTreeVisualization;
