'use client';
import React from 'react';

const Resume_text = ({ resumeText }) => {
  return (
    <div className="left bg-purple-500/1 p-4 h-fill w-1/3 rounded-lg overflow-y-auto mb-5">
        <h2 className='font-bold text-2xl text-center text-purple-800 my-3'>Resume Text</h2>
      <div className="flex gap-2 h-fill">
        <div className="bg-purple-500/10 p-4 rounded-lg overflow-y-auto">
          <p className="text-l text-gray-700 whitespace-pre-wrap">{resumeText}</p>
        </div>
        </div>
      </div>
// 
  );
};

export default Resume_text;
