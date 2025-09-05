// src/components/Footer.jsx
import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa'; // Assuming you have LinkedIn too

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800 text-slate-400 py-6 text-center">
      <div className="flex justify-center gap-6 mb-4">
        <a href="https://github.com/arora427" target="_blank" rel="noopener noreferrer" className="hover:text-white transition duration-300">
          <FaGithub className="w-8 h-8" />
        </a>
        {/* Add other social links like this */}
        {/* <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white transition duration-300">
          <FaLinkedin className="w-8 h-8" />
        </a> */}
      </div>
      <p>&copy; {currentYear} Saksham. All rights reserved.</p>
    </footer>
  );
};

export default Footer;