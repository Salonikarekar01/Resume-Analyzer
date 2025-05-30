'use client';

import React, { useEffect, useState } from 'react';
import Responce1 from '@/components/Responce1';
import Responce2 from '@/components/Responce2';
import Loader from '@/components/Loader';

const SuggestionsPage = () => {
  const [loading, setLoading] = useState(true);
  const [llm1, setLlm1] = useState('');
  const [llm2, setLlm2] = useState('');

  useEffect(() => {
    const base64 = localStorage.getItem('resumeFile');
    const prompt = localStorage.getItem('prompt');
    const fileName = localStorage.getItem('resumeFileName');

    if (!base64 || !prompt) {
      alert('Missing data. Please upload again.');
      return;
    }

    // Convert base64 to Blob
    const byteString = atob(base64.split(',')[1]);
    const mimeString = base64.split(',')[0].split(':')[1].split(';')[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mimeString });
    const file = new File([blob], fileName || 'resume.pdf', { type: mimeString });

    // Prepare form data
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('prompt', prompt);

    fetch('http://localhost:8000/upload-file', {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        const parsed = JSON.parse(data.text);
        setLlm1(parsed['Mistral 7B']);
        setLlm2(parsed['LLaMA 3 8B']);
      })
      .catch((err) => {
        console.error('Error in suggestions:', err);
        alert('Failed to fetch suggestions.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <> <div className="h-[89vh] w-full flex  items-center justify-center">
    <div className='bg-purple-300/10 w-150 h-70 flex flex-col justify-center items-center rounded-4xl'> <Loader/> 
    <span className="text-purple-900 font-bold text-xl mt-9 animate-pulse">Analyzing resume...</span>
    </div>
    
  </div>
  </>;

  return (
    <div className="flex">
      <Responce1 resumeText="Resume uploaded successfully" llm1_output={llm1} />
      <Responce2 resumeText="Resume uploaded successfully" llm2_output={llm2} />
    </div>
  );
};

export default SuggestionsPage;
