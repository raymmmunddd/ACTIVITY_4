'use client';
import { useState } from 'react';
import { Github, Linkedin, Instagram } from 'lucide-react';

export default function ProfilePage() {
  const [buttonText, setButtonText] = useState('Click Me!');
  const [textColor, setTextColor] = useState('text-slate-300');

  const handleButtonClick = () => {
    const colors = ['text-purple-600', 'text-pink-600', 'text-green-600', 'text-orange-600', 'text-blue-600'];
    const messages = ['Amazing!', 'Fantastic!', 'Awesome!', 'Great!', 'Cool!'];
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    setTextColor(randomColor);
    setButtonText(randomMessage);
    
    setTimeout(() => {
      setButtonText('Click Me!');
    }, 1500);
  };

  return (
    <section className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Welcome to My
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                PROFILE
              </span>
            </h1>
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                BSIT Student | Web Developer
              </h3>
              <p className={`leading-relaxed ${textColor} transition-colors duration-300`}>
                I am a 3rd Year Bachelor of Science in Information Technology student with an interest in emerging technologies. 
                I'm open to exploring current industry trends and practical applications, with a focus on problem-solving, 
                system development, and creating efficient digital solutions.
              </p>
            </div>
            
            <button
              onClick={handleButtonClick}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg mb-4"
            >
              {buttonText}
            </button>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl">
                <img 
                  src="/me.jpg" 
                  alt="Raymund Leean Caolboy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8" >Connect With Me</h3>
          <div className="flex justify-center gap-6">
            <a 
              href="https://github.com/raymmmunddd" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 p-6 rounded-xl transition-all border border-slate-700 hover:border-blue-500 transform hover:scale-110"
            >
              <Github className="w-10 h-10 text-white mb-2 mx-auto" />
              <span className="text-slate-300 text-sm">GitHub</span>
            </a>
            <a 
              href="https://www.instagram.com/raycaolboy/" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 p-6 rounded-xl transition-all border border-slate-700 hover:border-pink-500 transform hover:scale-110"
            >
              <Instagram className="w-10 h-10 text-white mb-2 mx-auto" />
              <span className="text-slate-300 text-sm">Instagram</span>
            </a>
            <a 
              href="https://ph.linkedin.com/in/raymund-leean-caolboy-360127335" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 p-6 rounded-xl transition-all border border-slate-700 hover:border-blue-400 transform hover:scale-110"
            >
              <Linkedin className="w-10 h-10 text-white mb-2 mx-auto" />
              <span className="text-slate-300 text-sm">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}