'use client';
import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { useRouter } from 'next/navigation';

const UploadSection = () => {
  const inputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [prompt, setPrompt] = useState('');
  const router = useRouter();

  const handleFileClick = () => {
    if (inputRef.current) {
      inputRef.current.value = null; // Reset input to allow same file re-select
      inputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile || !prompt) {
      alert('Please upload a resume and enter a prompt.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      localStorage.setItem('resumeFile', reader.result);
      localStorage.setItem('resumeFileName', selectedFile.name);
      localStorage.setItem('prompt', prompt);
      router.push('/suggestions');
    };
    reader.readAsDataURL(selectedFile);
  };

  return (
    <div className="max-w-md mx-auto rounded-lg overflow-hidden md:max-w-xl">
      <div className="md:flex">
        <div className="w-full p-3">
          <div
            className="relative h-48 rounded-lg border-2 border-purple-500 bg-gray-50 flex justify-center items-center shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out"
            
          >
            <div className="absolute flex flex-col items-center pointer-events-none">
              <img
                alt="File Icon"
                className="mb-3"
                src="https://img.icons8.com/dusk/64/000000/file.png"
              />
              <span className="block text-gray-500 font-semibold">Drag & drop your Resume here</span>
              <span className="block text-gray-400 font-normal mt-1">or click to upload</span>
            </div>
            <input
              type="file"
              ref={inputRef}
              onChange={handleFileChange}
              className="h-full w-full opacity-0 cursor-pointer"
              accept=".pdf"
            />
          </div>

          <StyledWrapper >
            <div className="mt-4 flex justify-center gap-4 flex-wrap" >
            <input
              type="text"
              placeholder="Enter your prompt"
              className="custom-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button className="cssbuttons-io-button" onClick={handleSubmit} type="button">
              <span>Upload</span>
            </button>
            </div>
          </StyledWrapper>
        </div>
      </div>
    </div>
  );
};

const StyledWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;

  .cssbuttons-io-button {
    padding: 0.8em 1.5em;
    background: linear-gradient(0deg, rgb(120, 47, 255), rgb(185, 132, 255));
    color: white;
    border: none;
    border-radius: 20em;
    font-size: 17px;
    font-weight: 500;
    transition: all 0.3s ease;
  }

  .custom-input {
    padding: 0.7em 1.2em;
    border: 2px #8b5cf6 solid;
    border-radius: 20em;
    font-size: 16px;
    color: #6b7280;
    background: white;
    width: 400px;
    outline: none;
  }
`;

export default UploadSection;
