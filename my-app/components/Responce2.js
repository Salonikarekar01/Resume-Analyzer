import React from 'react';

const Responce2 = ({ resumeText, llm2_output }) => {
  return (
    <div className="bg-purple-500/1 p-4 h-[100vh] w-1/2 rounded-lg">
      <h2 className="font-bold text-2xl text-center text-purple-800 my-3">Response 2 (LLM 2)</h2>
      <div className="flex gap-2 h-full">
        <div className="bg-purple-500/10 p-4 w-1/2 rounded-lg overflow-auto">
          <p className="font-bold text-xl text-center text-purple-800 my-1">Resume Text</p>
          <p className="text-sm text-gray-800 whitespace-pre-wrap">{resumeText}</p>
        </div>
        <div className="bg-purple-500/10 p-4 w-1/2 rounded-lg overflow-auto">
          <p className="font-bold text-xl text-center text-purple-800 my-1">LLM Output</p>
          <p className="text-sm text-gray-800 whitespace-pre-wrap">{llm2_output}</p>
        </div>
      </div>
    </div>
  );
};

export default Responce2;
