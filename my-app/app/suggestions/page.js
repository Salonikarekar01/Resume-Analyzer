// SuggestionsPage.jsx
'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import Responce1 from '@/components/Responce1';
import Responce2 from '@/components/Responce2';
import Resume_text from '@/components/Resume_text';
import Next_btn from '@/components/Next_btn';

const Loader = dynamic(() => import('@/components/Loader'), { ssr: false });

const SuggestionsPage = () => {
  const [loading, setLoading] = useState(true);
  const [llm1, setLlm1] = useState('');
  const [llm2, setLlm2] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    const base64 = localStorage.getItem('resumeFile');
    const prompt = localStorage.getItem('prompt');
    const fileName = localStorage.getItem('resumeFileName');

    if (!base64 || !prompt) {
      alert('Missing data. Please upload again.');
      setLoading(false);
      return;
    }

    const byteString = atob(base64.split(',')[1]);
    const mimeString = base64.split(',')[0].split(':')[1].split(';')[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mimeString });
    const file = new File([blob], fileName || 'resume.pdf', { type: mimeString });

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('prompt', prompt);

    fetch('http://localhost:8000/upload-file', {
      method: 'POST',
      body: formData,
    })
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
  const parsed = JSON.parse(data.text);

  // Save data for /Generateresume page
  localStorage.setItem('resumeText', parsed.resume);
  localStorage.setItem('mistralFeedback', parsed['Mistral 7B']);
  localStorage.setItem('llamaFeedback', parsed['LLaMA 3 8B']);

  // Update state for display
  setResumeText(parsed.resume || 'Resume could not be extracted.');
  setLlm1(parsed['Mistral 7B']);
  setLlm2(parsed['LLaMA 3 8B']);
})

      .catch((err) => {
        console.error('Error in suggestions:', err);
        setError('Failed to fetch suggestions.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="h-[89vh] w-full flex items-center justify-center">
        <div className="bg-purple-300/10 w-150 h-70 flex flex-col justify-center items-center rounded-4xl">
        <div className='flex justify-center items-center' >
          <Loader />
          </div>
          <span className="text-purple-900 font-bold text-center text-xl mt-9 animate-pulse">
            Analyzing resume...
          </span>
        </div>
      </div>
      
    );
  }

  if (error) {
    return (
      <div className="h-[89vh] w-full flex items-center justify-center">
        <span className="text-red-600 font-bold text-xl">{error}</span>
      </div>
    );
  }

  return (
    <>
      <div className="flex h-fill">
        <Resume_text resumeText={resumeText} />
        <Responce1 resumeText={resumeText} llm1_output={llm1} />
        <Responce2 resumeText={resumeText} llm2_output={llm2} />
      </div>
      <div className=" w-[95vw] h-[10vh]">
        <Next_btn resumeText={resumeText} feedbackText={`${llm1}\n\n${llm2}`} />

      </div>
      <div className="text-center mb-10">
        <Link href="/" className="underline text-black mb-20">
          ← Back to Home
        </Link>
      </div>
    </>
  );
};

export default SuggestionsPage;
