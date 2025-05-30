'use client';
import React from 'react';
import ReactMarkdown from 'react-markdown';

const Responce2 = ({ resumeText, llm2_output }) => {
  return (
    <div className="left bg-purple-500/1 p-4 h-fill w-1/2 rounded-lg overflow-y-auto mb-5">
      <h2 className='font-bold text-2xl text-center text-purple-800 my-3'>Response 2 (LLaMA 3 8B)</h2>
      <div className="flex gap-2 h-fill">
        <div className="bg-purple-500/10 p-4 w-1/2 rounded-lg overflow-y-auto">
          <p className='font-bold text-xl text-center text-purple-800 mb-2'>Resume Text</p>
          <p className="text-l text-gray-700 whitespace-pre-wrap">{resumeText}</p>
        </div>
        <div className="bg-purple-500/10 p-4 w-1/2 h-fill rounded-lg overflow-y-auto">
          <p className='font-bold text-xl text-center text-purple-800 mb-2'>LLM Output</p>
          <div className="text-l text-gray-800 h-fill whitespace-pre-wrap">
            <ReactMarkdown>{llm2_output}</ReactMarkdown>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Responce2;
