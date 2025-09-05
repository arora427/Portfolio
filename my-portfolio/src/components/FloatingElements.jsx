import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const FloatingElements = () => {
  const { isDark } = useTheme();
  
  const shapes = [
    { id: 1, type: 'circle', size: 20, delay: 0, duration: 20 },
    { id: 2, type: 'triangle', size: 30, delay: 2, duration: 25 },
    { id: 3, type: 'square', size: 25, delay: 4, duration: 22 },
    { id: 4, type: 'circle', size: 15, delay: 1, duration: 18 },
    { id: 5, type: 'diamond', size: 35, delay: 3, duration: 28 },
    { id: 6, type: 'hexagon', size: 28, delay: 5, duration: 24 },
  ];

  const getShapeClasses = (type) => {
    const baseClasses = 'absolute opacity-20 animate-float';
    switch (type) {
      case 'circle':
        return `${baseClasses} rounded-full bg-gradient-to-r from-cyan-400 to-blue-500`;
      case 'triangle':
        return `${baseClasses} bg-gradient-to-r from-purple-400 to-pink-400`;
      case 'square':
        return `${baseClasses} bg-gradient-to-r from-green-400 to-blue-500 rotate-45`;
      case 'diamond':
        return `${baseClasses} bg-gradient-to-r from-yellow-400 to-red-500 rotate-45`;
      case 'hexagon':
        return `${baseClasses} bg-gradient-to-r from-indigo-400 to-purple-600`;
      default:
        return baseClasses;
    }
  };

  const getRandomPosition = () => ({
    top: `${Math.random() * 80 + 10}%`,
    left: `${Math.random() * 80 + 10}%`,
  });

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {shapes.map((shape) => (
        <div
          key={shape.id}
          className={`${getShapeClasses(shape.type)} ${isDark ? 'opacity-20' : 'opacity-10'}`}
          style={{
            width: `${shape.size}px`,
            height: `${shape.size}px`,
            ...getRandomPosition(),
            animationDelay: `${shape.delay}s`,
            animationDuration: `${shape.duration}s`,
          }}
        />
      ))}
      
      {/* Additional gradient orbs */}
      <div className={`absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-purple-600/${isDark ? '20' : '10'} to-pink-600/${isDark ? '20' : '10'} rounded-full blur-3xl animate-pulse`} />
      <div className={`absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-cyan-600/${isDark ? '20' : '10'} to-blue-600/${isDark ? '20' : '10'} rounded-full blur-3xl animate-pulse`} style={{animationDelay: '2s'}} />
      <div className={`absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-green-600/${isDark ? '10' : '5'} to-emerald-600/${isDark ? '10' : '5'} rounded-full blur-3xl animate-pulse`} style={{animationDelay: '4s'}} />
    </div>
  );
};

export default FloatingElements;
