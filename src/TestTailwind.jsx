import React from 'react';

const TestTailwind = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Tailwind CSS Test
        </h1>
        <p className="text-gray-600 mb-4">
          If you can see this styled correctly, Tailwind CSS is working!
        </p>
        <button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-md transition-colors">
          Test Button
        </button>
      </div>
    </div>
  );
};

export default TestTailwind;
