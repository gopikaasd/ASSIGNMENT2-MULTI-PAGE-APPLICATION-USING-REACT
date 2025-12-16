import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className='text-5xl font-bold text-gary-900 mb-6'>Welcome to the Multi-Page React App!</h1>
        <p className='text-xl text-gray-600 mb-8 max-w-2xl mx-auto'>This application demonstrates routing with React Router.</p>
        <div className="flex justify-center space-x-4 mb-12">
          {/* Navigation */}
          <Link to="/about" className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold">About Page</Link>
          <Link to="/users" className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold">Users Page</Link>

        </div>
      </div>
    </div>
  );
}

export default Home;
