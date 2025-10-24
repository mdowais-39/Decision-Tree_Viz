import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'framer-motion';

const AnimatedTreeVisualization = ({ treeData, activePath = [], highlightNodeId }) => {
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

    // Filter nodes to only show revealed ones (those without undefined children marker)
    const visibleNodes = treeNodes.descendants();
    const visibleLinks = treeNodes.links();

    // Add links with animation
    const links = svg.selectAll('.link')
      .data(visibleLinks)
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('stroke', (d) => {
        const isInPath = activePath.includes(d.source.data.id) && activePath.includes(d.target.data.id);
        if (isInPath) {
          return 'hsl(var(--primary))';
        }
        if (d.target.data.inactive) {
          return 'hsl(var(--node-inactive))';
        }
        return 'hsl(var(--border))';
      })
      .attr('stroke-width', (d) => {
        const isInPath = activePath.includes(d.source.data.id) && activePath.includes(d.target.data.id);
        return isInPath ? 3 : 2;
      })
      .attr('stroke-opacity', 0)
      .attr('stroke-dasharray', function() {
        const length = this.getTotalLength();
        return `${length} ${length}`;
      })
      .attr('stroke-dashoffset', function() {
        return this.getTotalLength();
      })
      .attr('d', d3.linkVertical()
        .x(d => d.x)
        .y(d => d.y));

    // Animate links growing
    links.transition()
      .duration(600)
      .attr('stroke-opacity', d => d.target.data.inactive ? 0.3 : 0.7)
      .attr('stroke-dashoffset', 0);

    // Add nodes
    const nodes = svg.selectAll('.node')
      .data(visibleNodes)
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x},${d.y})`);

    // Add circles for nodes with grow animation
    nodes.append('circle')
      .attr('r', 0)
      .attr('fill', d => {
        if (d.data.inactive) {
          return 'hsl(var(--node-inactive))';
        }
        if (highlightNodeId === d.data.id) {
          return 'hsl(var(--node-highlight))';
        }
        if (activePath.includes(d.data.id) && d.data.type === 'leaf') {
          return 'hsl(var(--node-leaf))';
        }
        if (activePath.includes(d.data.id)) {
          return 'hsl(var(--primary))';
        }
        return d.children || d._children ? 'hsl(var(--node-decision))' : 'hsl(var(--node-leaf))';
      })
      .attr('stroke', d => {
        if (highlightNodeId === d.data.id) {
          return 'hsl(var(--primary))';
        }
        return 'hsl(var(--background))';
      })
      .attr('stroke-width', 3)
      .style('filter', d => {
        if (highlightNodeId === d.data.id) {
          return 'drop-shadow(0 0 12px hsl(var(--primary)))';
        }
        if (activePath.includes(d.data.id)) {
          return 'drop-shadow(0 2px 8px rgba(0,0,0,0.15))';
        }
        return 'none';
      })
      .transition()
      .duration(500)
      .delay((d, i) => i * 100)
      .attr('r', d => {
        if (highlightNodeId === d.data.id) return 32;
        if (d.data.inactive) return 20;
        return 24;
      });

    // Add labels with fade in
    nodes.append('text')
      .attr('dy', d => d.data.type === 'leaf' ? 45 : -35)
      .attr('text-anchor', 'middle')
      .style('font-size', d => {
        if (highlightNodeId === d.data.id) return '14px';
        if (d.data.inactive) return '11px';
        return '12px';
      })
      .style('font-weight', d => highlightNodeId === d.data.id ? '600' : '500')
      .style('fill', d => d.data.inactive ? 'hsl(var(--muted-foreground))' : 'hsl(var(--foreground))')
      .style('opacity', 0)
      .text(d => d.data.name)
      .transition()
      .duration(500)
      .delay((d, i) => i * 100 + 200)
      .style('opacity', d => d.data.inactive ? 0.5 : 1);

    // Add condition labels on edges
    svg.selectAll('.edge-label')
      .data(visibleLinks)
      .enter()
      .append('text')
      .attr('class', 'edge-label')
      .attr('x', d => (d.source.x + d.target.x) / 2)
      .attr('y', d => (d.source.y + d.target.y) / 2 - 5)
      .attr('text-anchor', 'middle')
      .style('font-size', '11px')
      .style('font-weight', '600')
      .style('fill', d => {
        const isInPath = activePath.includes(d.source.data.id) && activePath.includes(d.target.data.id);
        if (isInPath) {
          return 'hsl(var(--primary))';
        }
        return 'hsl(var(--muted-foreground))';
      })
      .style('opacity', 0)
      .text(d => d.target.data.condition || '')
      .transition()
      .duration(500)
      .delay((d, i) => i * 100 + 300)
      .style('opacity', d => d.target.data.inactive ? 0.4 : 0.9);

    // Add pulsing animation for highlighted node
    if (highlightNodeId) {
      const highlightedNode = nodes.filter(d => d.data.id === highlightNodeId);
      
      const pulse = () => {
        highlightedNode.select('circle')
          .transition()
          .duration(1000)
          .attr('r', 36)
          .transition()
          .duration(1000)
          .attr('r', 32)
          .on('end', pulse);
      };
      
      pulse();
    }

  }, [treeData, activePath, highlightNodeId, dimensions]);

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

export default AnimatedTreeVisualization;