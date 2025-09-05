import React from 'react';

const TestApp = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold text-cyan-400 mb-8">Portfolio Test</h1>
      <div className="space-y-4">
        <p className="text-lg">If you can see this, the basic React setup is working.</p>
        <p className="text-slate-300">Tailwind CSS is also working if this text appears gray.</p>
        <div className="w-full h-2 bg-slate-700 rounded">
          <div className="w-1/2 h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded"></div>
        </div>
        <p className="text-sm text-slate-400">Testing gradients and layout...</p>
      </div>
    </div>
  );
};

export default TestApp;
