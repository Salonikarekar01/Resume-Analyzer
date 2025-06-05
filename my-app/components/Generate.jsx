'use client';
import React from 'react';
import styled from 'styled-components';

const GenerateButton = () => {
  const handleGenerate = async () => {
    const resumeText = localStorage.getItem('rawResumeText');
    const feedbackText = localStorage.getItem('llmOutput');
    const fileName = 'Revised_Resume';

    if (!resumeText || !feedbackText) {
      alert('Missing resume or feedback. Please re-analyze.');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/generate-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, feedbackText, filename: fileName })
      });

      if (!response.ok) throw new Error('Failed to generate resume');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileName}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error generating resume:', error);
      alert('Error generating resume.');
    }
  };

  return (

       <div className="flex justify-center items-center mt-5">
      <button onClick={handleGenerate} className=" cursor-pointer relative flex items-center justify-center gap-2 w-38 h-12 rounded-full bg-[#1C1A1C]  text-[#AAAAAA] font-medium transition-all duration-450 ease-in-out hover:bg-gradient-to-t from-[#866cba] to-[#9277ea] hover:shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4),inset_0px_-4px_0px_0px_rgba(0,0,0,0.2),0px_0px_0px_4px_rgba(255,255,255,0.2),0px_0px_20px_0px_#9917FF] hover:translate-y-[-2px]">
        
        <svg height={12} width={12} fill="#AAAAAA" viewBox="0 0 24 24" className="transition-all duration-800 ease sparkle hover:fill-white hover:scale-125">
          <path d="M10,21.236,6.755,14.745.264,11.5,6.755,8.255,10,1.764l3.245,6.491L19.736,11.5l-6.491,3.245ZM18,21l1.5,3L21,21l3-1.5L21,18l-1.5-3L18,18l-3,1.5ZM19.333,4.667,20.5,7l1.167-2.333L24,3.5,21.667,2.333,20.5,0,19.333,2.333,17,3.5Z" />
        </svg>
        <span className="text-[#AAAAAA] transition-all duration-450 ease-in-out hover:text-white">Generate PDF</span>
        
      </button>
    </div>

  );
};



export default GenerateButton;
