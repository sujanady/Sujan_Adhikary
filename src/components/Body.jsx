import React from 'react'

import { useState, useEffect } from 'react';

function Icon({ link, icon, alt }) {
  return (
    <>
      <a
        href={link}
        target="_blank"
        className="hover:scale-110 transition-transform bg-slate-700/50 p-3 rounded-2xl ring-1 ring-slate-500 hover:ring-amber-400 flex justify-center items-center"
      >
        <img
          src={icon}
          alt={alt}
          className="w-[45px] h-[45px] invert"
        />
      </a>

    </>
  )
}



const Body = () => {

  const [text, setText] = useState('Initial Text');
  const [index, setIndex] = useState(0);
  const textArray = [' Web ', ' Front-end', ' Back-end', ' Web Designing'];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % textArray.length);
    }, 3000); // Change text every 2 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12 w-full bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 flex flex-col md:flex-row items-center justify-center px-6 sm:px-10 overflow-hidden">
      {/* Left Side */}
      <div className="w-full md:w-1/2 h-full flex justify-center items-center mt-8 md:mt-0">
        <div className="w-full sm:w-[85%] max-w-xl text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-semibold text-yellow-300 mb-4">Hi there, 👋</h2>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-100 mb-4">I'm Sujan Adhikary</h1>
          <h3 className="text-3xl md:text-5xl font-semibold text-yellow-300 mb-6">Working at TCS</h3>

          {/* Dynamic text */}
          <div className="flex justify-center md:justify-start items-center gap-2 sm:gap-3 text-2xl sm:text-3xl md:text-4xl mb-10">
            <span className="text-blue-400 font-semibold">I'm into</span>
            <span className="text-amber-400 font-bold animate-pulse">{textArray[index]}</span>
          </div>

          {/* Icons */}
          <div className="flex justify-center md:justify-start flex-wrap gap-4 sm:gap-8 mt-8">
            <Icon link="https://linkedin.com/in/sujan-adhikary-840861334" icon='/linkdin.svg' alt='Github' />

            <Icon link="https://github.com/sujanady" icon='/github.svg' alt='Github' />

            <Icon link="https://x.com/sujanady" icon='/x.svg' alt='Github' />

            <Icon link="https://www.facebook.com/sujan.adhikary26/" icon='/facebook.svg' alt='Github' />
          </div>

          {/* Resume Button */}
          <div className="mt-10">
            <a href="resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold bg-gradient-to-r from-sky-500 to-blue-600 text-amber-300 px-8 py-3 rounded-lg ring-1 ring-slate-400 hover:scale-105 hover:shadow-lg transition-all">
              Resume
            </a>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full md:w-1/2 flex justify-center items-center mt-10 md:mt-0">
        <img
          src="/developer.svg"
          alt="Developer illustration"
          className="w-[80%] max-w-lg drop-shadow-[0_0_40px_rgba(56,189,248,0.3)] animate-float"
        />
      </div>
    </div>
  )
}

export default Body
