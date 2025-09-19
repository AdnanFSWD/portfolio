"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Adnan.dev
        </Link>

        {/* Links */}
        <div className="hidden md:flex space-x-6">
          <Link href="#home" className="hover:text-blue-500">Home</Link>
          <Link href="#experience" className="hover:text-blue-500">Experience</Link>
          <Link href="#skills" className="hover:text-blue-500">Skills</Link>
          <Link href="#projects" className="hover:text-blue-500">Projects</Link>
          <Link href="#contact" className="hover:text-blue-500">Contact</Link>
        </div>

        {/* Resume Button */}
        <a 
          href="/Adnan_Resume.pdf" 
          target="_blank"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
