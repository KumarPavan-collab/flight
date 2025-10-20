
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} AeroBook AI. All rights reserved.</p>
        <p className="text-sm mt-1">Fly with the power of AI.</p>
      </div>
    </footer>
  );
};

export default Footer;
