import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white mt-12">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h3 className="text-2xl font-bold bg-gradient-to-b from-gray-200 to-gray-400 bg-clip-text text-transparent">VINSKOP</h3>
            <p className="text-gray-400">Your one-stop shop for everything.</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-accent">About</a>
            <a href="#" className="text-gray-400 hover:text-accent">Contact</a>
            <a href="#" className="text-gray-400 hover:text-accent">Privacy Policy</a>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-400">
          &copy; {new Date().getFullYear()} VINSKOP. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
