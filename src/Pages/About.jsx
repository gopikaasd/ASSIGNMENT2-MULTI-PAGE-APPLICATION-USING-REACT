import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">About This User Portal Application</h1>
      <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
        <p className="text-gray-600 mb-6 leading-relaxed">
          It is a sample React application built to showcase multi-page navigation using React Router DOM.
          This application illustrates best practices in modern web
          development, including component organization, dynamic routing, and responsive design.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Key Features</h2>
        <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
          <li>Multi-page navigation using custom React Router</li>
          <li>Dynamic route parameters for user profiles</li>
          <li>Active link highlighting in navigation</li>
          <li>Responsive design with Tailwind CSS</li>
          <li>Functional React components with hooks</li>
        </ul>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Technology</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">React</span>
          <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">React Router DOM</span>
          <span className="bg-cyan-100 text-cyan-800 px-4 py-2 rounded-full text-sm font-medium">Tailwind CSS</span>
          <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">JavaScript</span>
        </div>

        <button className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md"
          onClick={() => navigate('/')}> ← Go Back to Home</button>
      </div>
    </div>
  );
}

export default About;