import React from 'react';
import { NavLink } from 'react-router-dom';
import '../index.css';

const NavBar = () => {
  return (
    <nav className='bg-linear-to-r from-blue-900 to-blue-300 shadow-lg'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          <div className="flex items-center">
            <span className="text-white text-xl font-bold">User Portal</span>
          </div>
          <div className="flex space-x-3">
            <NavLink to="/" className={({ isActive }) => `px-4 py-2 rounded-md text-sm font-medium transition-colors ${(isActive ? 'bg-white text-blue-600' : 'text-white hover:bg-blue-700')}`}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `px-4 py-2 rounded-md text-sm font-medium transition-colors ${(isActive ? 'bg-white text-blue-600' : 'text-white hover:bg-blue-700')}`}>About</NavLink>
            <NavLink to="/users" className={({ isActive }) => `px-4 py-2 rounded-md text-sm font-medium transition-colors ${(isActive ? 'bg-white text-blue-600' : 'text-white hover:bg-blue-700')}`}>Users</NavLink>
          </div>
        </div>
      </div>

    </nav>
  );
}

export default NavBar;