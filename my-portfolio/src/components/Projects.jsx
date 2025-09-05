// src/components/Projects.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, Code, Server, Palette, ShoppingCart, Brain, Gamepad2 } from 'lucide-react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

// Enhanced project data with more projects and details
const myProjects = [
  {
    id: 1,
    title: 'ChatWave',
    description: 'A full-stack, real-time application for both chat and video calls, allowing users to engage in instant messaging through a responsive and intuitive user interface.',
    longDescription: 'Developed ChatWave with secure user authentication using JWT and seamless, interactive chat experience powered by GetStream.io for real-time functionalities. Built with React.js, leveraging Tailwind CSS and DaisyUI for modern design, and TanStack Query for efficient server-state management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'GetStream.io', 'TanStack Query', 'Tailwind CSS', 'DaisyUI', 'JWT'],
    githubLink: 'https://github.com/arora427/ChatWave',
    liveLink: '#',
    icon: Code,
    color: 'from-blue-500 to-cyan-500',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop'
  },
];

const ProjectCard = ({ project, index, isVisible }) => {
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-slate-900/50 glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500"
    >
      {/* Project Image with Overlay */}
      <div className="relative h-48 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60 group-hover:opacity-40 transition-opacity duration-500`} />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-white/20">
            {project.category}
          </span>
        </div>

        {/* Hover Overlay with Actions */}
        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
          <div className="flex gap-4">
            <motion.a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-cyan-500/50 transition-colors duration-300"
            >
              <Eye className="w-5 h-5 text-white" />
            </motion.a>
            <motion.a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-gray-500/50 transition-colors duration-300"
            >
              <Github className="w-5 h-5 text-white" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`p-2 rounded-lg bg-gradient-to-r ${project.color} bg-opacity-20`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-slate-300 text-sm leading-relaxed mb-4 group-hover:text-slate-200 transition-colors duration-300">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs font-medium rounded-full border border-slate-600/50 group-hover:border-cyan-400/30 transition-colors duration-300"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-3 py-1 text-slate-400 text-xs font-medium">
              +{project.tech.length - 4} more
            </span>
          )}
        </div>

        {/* Action Links */}
        <div className="flex gap-4">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium text-sm transition-colors duration-300"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-slate-300 font-medium text-sm transition-colors duration-300"
          >
            <Github className="w-4 h-4" />
            Code
          </a>
        </div>
      </div>

      {/* Glow Effect */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />
    </motion.div>
  );
};

const Projects = () => {
  const [projectsRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="projects" ref={projectsRef} className="py-20 px-5 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8" />
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="flex justify-center">
          <div className="max-w-md w-full">
          {myProjects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              isVisible={isVisible}
            />
          ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-slate-300 mb-8">
            Want to see more of my work?
          </p>
          <motion.a
            href="https://github.com/arora427"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-800 text-white font-semibold rounded-full hover:from-gray-600 hover:to-gray-700 transition-all duration-300 hover:shadow-lg hover:shadow-gray-500/25"
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;