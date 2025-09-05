// src/components/Skills.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaDatabase, FaCloud } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiMongodb, SiExpress, SiTypescript, SiPython, SiDocker} from 'react-icons/si';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const skillCategories = {
  'Front-End': [
    { name: 'React.js', level: 85, icon: <FaReact className="w-8 h-8" />, color: 'from-cyan-400 to-cyan-600' },
    { name: 'JavaScript (ES6+)', level: 80, icon: <SiJavascript className="w-8 h-8" />, color: 'from-yellow-400 to-yellow-600' },
    { name: 'HTML5', level: 90, icon: <FaHtml5 className="w-8 h-8" />, color: 'from-orange-400 to-orange-600' },
    { name: 'CSS3', level: 85, icon: <FaCss3Alt className="w-8 h-8" />, color: 'from-blue-400 to-blue-600' },
    { name: 'Tailwind CSS', level: 80, icon: <SiTailwindcss className="w-8 h-8" />, color: 'from-teal-400 to-teal-600' },
  ],
  'Back-End': [
    { name: 'Node.js', level: 75, icon: <FaNodeJs className="w-8 h-8" />, color: 'from-green-400 to-green-600' },
    { name: 'Express.js', level: 75, icon: <SiExpress className="w-8 h-8" />, color: 'from-gray-400 to-gray-600' },
    { name: 'MongoDB', level: 70, icon: <SiMongodb className="w-8 h-8" />, color: 'from-green-400 to-green-600' },
  ],
  'Programming Languages': [
    { name: 'JavaScript', level: 80, icon: <SiJavascript className="w-8 h-8" />, color: 'from-yellow-400 to-yellow-600' },
    { name: 'Java', level: 60, icon: <FaDatabase className="w-8 h-8" />, color: 'from-red-400 to-orange-400' },
    { name: 'C++', level: 55, icon: <FaDatabase className="w-8 h-8" />, color: 'from-blue-400 to-purple-400' },
    { name: 'C', level: 50, icon: <FaDatabase className="w-8 h-8" />, color: 'from-gray-400 to-blue-400' },
  ],
  'Tools & IDEs': [
    { name: 'VS Code', level: 85, icon: <FaGitAlt className="w-8 h-8" />, color: 'from-blue-400 to-blue-600' },
    { name: 'GitHub', level: 75, icon: <FaGithub className="w-8 h-8" />, color: 'from-gray-400 to-gray-600' },
    { name: 'Linux', level: 60, icon: <FaCloud className="w-8 h-8" />, color: 'from-yellow-400 to-orange-600' },
    { name: 'Android Studio', level: 50, icon: <FaDatabase className="w-8 h-8" />, color: 'from-green-400 to-blue-600' },
  ]
};

const ProgressBar = ({ skill, isVisible, delay }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setWidth(skill.level);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, skill.level, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
      className="group p-6 glass rounded-xl hover:bg-white/5 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color} bg-opacity-20`}>
            <div className="text-white">{skill.icon}</div>
          </div>
          <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
            {skill.name}
          </h3>
        </div>
        <span className="text-sm font-medium text-cyan-400">{skill.level}%</span>
      </div>
      
      <div className="relative h-3 bg-slate-700 rounded-full overflow-hidden">
        <div 
          className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${width}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [skillsRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="skills" ref={skillsRef} className="py-20 px-5 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills</span> & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8" />
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="space-y-16">
          {Object.entries(skillCategories).map(([category, skills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              className=""
            >
              <h3 className="text-2xl font-bold text-center mb-8 text-cyan-400">
                {category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill, index) => (
                  <ProgressBar 
                    key={skill.name} 
                    skill={skill} 
                    isVisible={isVisible}
                    delay={categoryIndex * 200 + index * 100}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 text-center"
        >
          <p className="text-lg text-slate-300 mb-8">
            Always learning and exploring new technologies to stay ahead of the curve
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['TanStack Query', 'GetStream.io', 'JWT', 'DaisyUI', 'Postman'].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 1.2 + (index * 0.1) }}
                className="px-4 py-2 glass rounded-full text-sm font-medium text-slate-300 border border-slate-600"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;