'use client';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';

import ReactMarkdown from 'react-markdown';

const Loader = dynamic(() => import('@/components/Loader'), { ssr: false });

const Page = () => {
  const [form, setForm] = useState({});
  const [resumeText, setResumeText] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResumeText('');
    setDownloadUrl('');

    try {
      const res = await fetch('http://localhost:8000/create-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Resume generation failed');

      const data = await res.json();
      setResumeText(data.text);

      const pdfBlob = await fetch(`http://localhost:8000/${data.pdf}`).then(r => r.blob());
      const pdfUrl = URL.createObjectURL(pdfBlob);
      setDownloadUrl(pdfUrl);
    } catch (err) {
      alert("⚠ Error generating resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="main font-sans m-auto my-10 w-[80vw] rounded-2xl bg-purple-500/10 text-purple-900">
      <div className="flex flex-col gap-4 mx-20 my-10">
        <h1 className="font-bold text-2xl text-center">Create Your Resume</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
          {[ 
            ['name', 'Name'], ['phone', 'Phone No.'], ['email', 'Email'],
            ['git', 'GitHub'], ['linkdin', 'LinkedIn'],
            ['tech1', 'Frontend Skills'], ['tech2', 'Backend Skills'], ['tech3', 'Tools/Technologies'],
            ['p1', 'Project 1'], ['p2', 'Project 2'], ['p3', 'Project 3'],
            ['c', 'Certifications'], ['q', 'Qualification'],
          ].map(([id, label]) => (
            <div key={id}>
              <label htmlFor={id}>{label}:</label>
              <input
                type="text"
                id={id}
                placeholder={`Enter your ${label}`}
                onChange={handleChange}
                className="bg-white w-full p-2 mx-2 rounded-xl"
                required
              />
            </div>
          ))}
          <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
            Generate Resume
          </button>
        </form>

        {loading && (
             <div className="h-[89vh] w-full flex items-center justify-center">
        <div className="bg-purple-300/10 w-150 h-70 flex flex-col justify-center items-center rounded-4xl">
          <div className='flex justify-center items-center'>
            <Loader />
          </div>
          <span className="text-purple-900 text-center font-bold text-xl mt-9 animate-pulse">
            Generating resumes...
          </span>
        </div>
      </div>
        )}

        {!loading && resumeText && (
          <div className="mt-8 p-4 bg-white text-black rounded-xl border border-purple-300">
            <h2 className="text-xl font-semibold mb-2">📄 Generated Resume:</h2>
            <pre className="whitespace-pre-wrap text-sm max-h-[400px] overflow-y-auto"><ReactMarkdown>{resumeText}</ReactMarkdown></pre>
            {downloadUrl && (
              <a
                href={downloadUrl}
                download="Tailored_Resume.pdf"
                className="mt-4 inline-block bg-purple-700 text-white px-4 py-2 rounded hover:bg-purple-800"
              >
                ⬇ Download PDF
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Page;
