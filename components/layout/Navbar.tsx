
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon';

const Navbar: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <Icon name="plane" className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold text-dark-gray">AeroBook AI</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link>
          <Link to="/#my-bookings" className="text-gray-600 hover:text-primary transition-colors">My Bookings</Link>
          <Link to="/#flight-status" className="text-gray-600 hover:text-primary transition-colors">Flight Status</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="text-gray-600 hover:text-primary transition-colors">Login</button>
          <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
