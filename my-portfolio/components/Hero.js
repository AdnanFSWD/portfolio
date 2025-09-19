"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
        
        {/* Left Content */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="text-blue-600">Mohammed Adnan</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-6">
            UI Developer (React.js, Next.js, Tailwind) — building responsive and high-performance web apps.
          </p>

          <div className="flex space-x-4">
            <a href="#projects" className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700">
              View Projects
            </a>
            <a href="#contact" className="border border-blue-600 text-blue-600 px-5 py-3 rounded-lg hover:bg-blue-600 hover:text-white">
              Let’s Connect
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <Image 
            src="/profile.png" 
            alt="Profile Picture" 
            width={300} 
            height={300} 
            className="rounded-full shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
