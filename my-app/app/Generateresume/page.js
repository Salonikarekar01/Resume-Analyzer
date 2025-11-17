// 📄 /app/Generateresume/page.js
'use client';

import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const Loader = dynamic(() => import('@/components/Loader'), { ssr: false });

const GenerateResumePage = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const resume = localStorage.getItem('resumeText');
    const mistral = localStorage.getItem('mistralFeedback');
    const llama = localStorage.getItem('llamaFeedback');

    if (!resume || !mistral || !llama) {
      setError('Missing resume or feedback data. Please go back and try again.');
      setLoading(false);
      return;
    }

    fetch('http://localhost:8000/generate-resume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resumeText: resume,
        feedbackMistral: mistral,
        feedbackLLaMA: llama
      })
    })
      .then((res) => res.json())
      .then((response) => setData(response))
      .catch(() => setError('Failed to generate revised resumes.'))
      .finally(() => setLoading(false));
  }, []);

  const handleDownload = (title) => {
    alert(`📄 ${title} has been downloaded.`);
  };

  if (loading) {
    return (
      <div className="h-[89vh] w-full flex items-center justify-center">
        <div className="bg-purple-300/10 w-150 h-70 flex flex-col justify-center items-center rounded-4xl">
          <div className='flex justify-center items-center'>
            <Loader />
          </div>
          <span className="text-purple-900 font-bold text-xl mt-9 animate-pulse">
            Generating resumes...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex justify-center items-center text-red-500">
        {error}
      </div>
    );
  }

  const ResumeCard = ({ title, resume, score, pdf }) => (
    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-3xl border border-purple-200">
      <h2 className="text-xl font-semibold text-purple-800 mb-2">{title}</h2>
      <p className="text-purple-700 mb-2 font-medium">ATS Score: <span className="font-bold">{score}/100</span></p>
      <pre className="whitespace-pre-wrap text-sm text-gray-800 bg-gray-50 p-3 rounded-md border border-gray-200 mb-4">
        <ReactMarkdown>{resume}</ReactMarkdown>
      </pre>
      <button
        onClick={async () => {
          const res = await fetch(pdf); // PDF URL from the backend
          const blob = await res.blob();
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.URL.revokeObjectURL(url);
          handleDownload(title); // optional alert
        }}
        className="inline-block px-4 py-2 bg-purple-700 text-white rounded hover:bg-purple-800 transition"
      >
        ⬇️ Download PDF
      </button>
    </div>
  );

  return (
    <div className="px-4 py-10 flex flex-col items-center gap-10">
      <h1 className="text-3xl font-bold text-purple-800 mb-6">Generated Resumes & ATS Scores</h1>

      {data?.original && (
        <ResumeCard
          title="📄 Original Resume"
          resume={data.original.text}
          score={data.original.ats}
          pdf={data.original.pdf}
        />
      )}

      {data?.mistral && (
        <ResumeCard
          title="🤖 Mistral Revised Resume"
          resume={data.mistral.text}
          score={data.mistral.ats}
          pdf={data.mistral.pdf}
        />
      )}

      {data?.llama && (
        <ResumeCard
          title="🦙 LLaMA Revised Resume"
          resume={data.llama.text}
          score={data.llama.ats}
          pdf={data.llama.pdf}
        />
      )}

      <Link href="/" className="text-purple-700 underline text-lg mt-8">
        ← Back to Home
      </Link>
    </div>
  );
};

export default GenerateResumePage;
