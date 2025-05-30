"use client"
import React from 'react';
        
const About = () => {
  return (

    <div className="w-fill bg-purple-500/10 px-6 py-12 text-gray-800 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-900 mb-6">About Our App</h1>
        <p className="text-lg mb-4">
          Welcome to our AI-powered Resume Analyzer! This tool is designed to help you improve your resume and increase your chances of landing your dream job.
        </p>

        <h2 className="text-2xl font-semibold text-purple-900 mt-6 mb-3">🌟 Features</h2>
        <ul className="list-disc list-inside text-base space-y-2">
          <li>🔍 <strong className='text-purple-800'>Resume Analysis:</strong> Get instant feedback on your uploaded resume.</li>
          <li>🎯 <strong className='text-purple-800'>AI Suggestions:</strong> Improve your resume with AI-generated tips.</li>
          <li>📄 <strong className='text-purple-800'>Auto-PDF Generation:</strong> Download an enhanced version of your resume.</li>
          <li>💼 <strong className='text-purple-800'>Job Recommendations:</strong> View relevant job roles based on your skills.</li>
        </ul>
                
        <h2 className="text-2xl font-semibold text-purple-900 mt-6 mb-3">🛠️ How to Use</h2>
        <ol className="list-decimal list-inside text-base space-y-2">
          <li>Click on the <strong className='text-purple-800'>Upload</strong> button to select your resume file (PDF or DOCX).</li>
          <li>The AI will analyze your resume and provide improvement suggestions.</li>
          <li>You can view recommendations and generate a better version of your resume.</li>
          <li>Explore job matches and download your new resume!</li>
        </ol>

        <div className="mt-8">
          <p className="text-md text-gray-600">
            We're committed to helping job seekers build strong resumes that stand out.
            Our AI engine is continuously improving to give you the best suggestions!
          </p>
        </div>
      </div>
    </div>

  );
};

export default About;
