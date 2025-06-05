'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

const Button = ({ resumeText, feedbackText }) => {
  const router = useRouter();

  const handleClick = () => {
    if (!resumeText || !feedbackText) {
      alert('Resume or Feedback is missing.');
      return;
    }

    // Save to localStorage
    localStorage.setItem('resumeText', resumeText);
    localStorage.setItem('feedbackText', feedbackText);

    // Navigate
    router.push('/Generateresume');
  };

  return (
    <>
      <style>{`
        .btn {
          font-family: 'Poppins', sans-serif;
          letter-spacing: 2px;
          background: none;
          color: rgba(196, 181, 253);
          position: relative;
          outline: none;
          border: 1px solid #4c1d95;
          height: 50px;
          width: 190px;
          font-size: 20px;
          z-index: 2;
          transition: 0.01s 0.23s ease-out all;
          overflow: hidden;
        }

        .btn:before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 55%;
          background: #4c1d95;
          z-index: -1;
          transition: 0.3s ease-in all;
        }

        .btn:after {
          content: "";
          position: absolute;
          left: -5%;
          top: 5%;
          height: 90%;
          width: 5%;
          background: rgba(196, 181, 253);
          transition: 0.4s 0.02s ease-in all;
        }

        .btn:hover {
          cursor: pointer;
          color: transparent;
        }

        .btn:hover:before {
          left: 120%;
          width: 25%;
        }

        .btn:hover:after {
          left: 100%;
          width: 70%;
        }

        .icon-right {
          position: absolute;
          top: 0;
          right: 0;
        }

        .icon-right:after {
          font-family: "FontAwesome";
          content: "→";
          color:purple;
          font-size: 24px;
          display: inline-block;
          position: relative;
          top: 26px;
          transform: translate3D(0, -55%, 0);
        }

        .icon-right.after:after {
          left: -250px;
          color: rgba(196, 181, 253);
          transition: 0.15s 0.25s ease left, 0.5s 0.05s ease color;
        }

        .icon-right.after:before {
          content: "NEXT";
          position: absolute;
          left: -230px;
          top: 14px;
          color: black;
          transition: 0.2s ease-in all;
        }

        .btn:hover > .icon-right.after:after {
          left: -80px;
          color: rgba(196, 181, 253);
          transition: 0.2s 0.2s ease all;
        }

        .btn:hover > .icon-right.after:before {
          left: -104px;
          top: 14px;
          opacity: 0.2;
          color: rgba(196, 181, 253);
        }
      `}</style>
        
      <div className="flex justify-end items-center">
        <button onClick={handleClick} className="btn">
          NEXT
          <span className="icon-right" />
          <span className="icon-right after" />
        </button>
      </div>
    </>
  );
};

export default Button;
