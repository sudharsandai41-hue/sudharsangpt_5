
import React from 'react';

const Logo: React.FC = () => (
  <svg 
    viewBox="0 0 100 100" 
    className="w-16 h-16 mr-4 text-black" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3"
    aria-hidden="true"
  >
    <rect x="29" y="29" width="42" height="42" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="29" cy="29" r="29" />
    <circle cx="71" cy="29" r="29" />
    <circle cx="29" cy="71" r="29" />
    <circle cx="71" cy="71" r="29" />
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-center text-center mb-8">
      <Logo />
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          GPT-5 Prompt Structure
        </h1>
        <p className="text-dark-gray mt-1">Transform your ideas into perfectly structured prompts.</p>
      </div>
    </header>
  );
};

export default Header;
