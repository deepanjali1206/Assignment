import React from 'react';
import { FaRobot, FaPaperPlane } from 'react-icons/fa';

const AIHeader = ({ searchQuery, onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(` Opura AI: searching for "${searchQuery}" ...`);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <div className="flex items-center gap-4">
     
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg">
          <FaRobot />
        </div>
        
       
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hello Opura</h1>
          <p className="text-gray-500 text-base">How can I help you today?</p>
        </div>
        
    
        <form onSubmit={handleSubmit} className="ml-auto flex items-center bg-gray-50 rounded-full px-3 py-1 border border-gray-200">
          <input
            type="text"
            placeholder="Search here"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="bg-transparent px-3 py-2 text-sm outline-none w-48"
          />
          <button type="submit" className="bg-indigo-500 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-indigo-600 transition-colors flex items-center gap-1">
            <FaPaperPlane className="text-xs" /> Ask
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIHeader;