import React, { useRef, useState } from 'react';
import styled from 'styled-components';

const UploadSection = () => {
  const inputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileClick = () => inputRef.current?.click();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      console.log("✅ Selected file:", file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile || !prompt) {
      alert("Please upload a resume and enter a prompt.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", selectedFile); // 🔧 match backend
    formData.append("prompt", prompt);

    try {
      setLoading(true);
      const response = await fetch("http://localhost:8000/upload-file", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("✅ Backend response:", data);

      if (data.text) {
        const parsed = JSON.parse(data.text); // 🔧 decode returned JSON string
        const outputs = Object.entries(parsed).map(([model, output]) => `\n\n🧠 ${model}:\n${output}`);
        setResumeText(outputs.join(''));
      } else {
        setResumeText("No output received.");
      }
    } catch (error) {
      console.error("❌ Upload failed:", error);
      setResumeText("Error occurred during submission.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto rounded-lg overflow-hidden md:max-w-xl">
      <div className="md:flex">
        <div className="w-full p-3">
          <div
            className="relative h-48 rounded-lg border-2 border-purple-500 bg-gray-50 flex justify-center items-center shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out"
            onClick={handleFileClick}
          >
            <div className="absolute flex flex-col items-center">
              <img alt="File Icon" className="mb-3" src="https://img.icons8.com/dusk/64/000000/file.png" />
              <span className="block text-gray-500 font-semibold">Drag & drop your Resume here</span>
              <span className="block text-gray-400 font-normal mt-1">or click to upload</span>
            </div>
            <input
              type="file"
              ref={inputRef}
              onChange={handleFileChange}
              className="h-full w-full opacity-0 cursor-pointer"
              accept=".pdf,.doc,.docx"
            />
          </div>

          <div className="mt-4 flex justify-center gap-4 flex-wrap">
            <StyledWrapper>
              <input
                type="text"
                placeholder="Enter your prompt"
                className="custom-input"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button className="cssbuttons-io-button" onClick={handleSubmit} type="button">
                <span>{loading ? "Uploading..." : "Upload"}</span>
              </button>
            </StyledWrapper>
          </div>

          {resumeText && (
            <div className="mt-6 bg-gray-100 p-4 rounded-lg border border-purple-300 whitespace-pre-wrap">
              <h2 className="text-lg font-semibold mb-2">LLM Outputs:</h2>
              <p className="text-sm text-gray-700">{resumeText}</p>
            </div>
          )}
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
    display: flex;
    align-items: center;
    padding: 0.8em 1.5em;
    color: white;
    background: linear-gradient(0deg, rgb(120, 47, 255), rgb(185, 132, 255));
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
