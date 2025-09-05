import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  // Close the mobile menu when a link is clicked
  const handleLinkClick = () => {
    if (isOpen) {
      setIsOpen(false);
    }
  };

  const navLinks = [
    { href: '#home', text: 'Home' },
    { href: '#about', text: 'About' },
    { href: '#skills', text: 'Skills' },
    { href: '#projects', text: 'Projects' },
    { href: '#contact', text: 'Contact' },
  ];

  return (
    <header className="bg-white/90 dark:bg-slate-900/80 backdrop-blur-sm fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-gray-200/20 dark:border-slate-700/30">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
          Saksham
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <nav className="flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-700 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 font-medium transition duration-300"
              >
                {link.text}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button and Theme Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button onClick={toggleMenu} className="text-slate-700 dark:text-white focus:outline-none">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}
      >
        <nav className="flex flex-col items-center py-4 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick} // Close menu on click
              className="py-2 text-slate-700 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 font-medium transition duration-300"
            >
              {link.text}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;