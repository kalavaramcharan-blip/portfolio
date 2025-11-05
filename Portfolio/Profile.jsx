
import React from 'react'
import RamSticker from '../Portfolio/Ramsticker.png'


const Profile = () => {
  return (
    <div className="flex items-center pt-20 justify-between">
      <div className="max-w-lg">
        <h2 className="text-2xl mb-2 text-gray-400">Hi, I'm</h2>
        <h1 className="text-6xl font-bold text-white leading-snug">Ram Charan</h1>
        <h3 className="text-4xl text-blue-400 mt-3 font-semibold">Front-End Developer</h3>
        <p className="mt-6 text-gray-400 leading-relaxed">
          Passionate about crafting interactive, user-focused web experiences using modern tools
          like React, Tailwind CSS, and Figma.
        </p>
        <a href="#contact">
          <button className="mt-8 bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-full font-semibold transition">
            Contact Me
          </button>
        </a>
      </div>
      <div className="relative">
        <img
          src={RamSticker}
          alt="Profile"
          className="rounded-full shadow-lg border-4 border-gray-600 w-[350px] h-[350px] object-cover"
        />
      </div>
    </div>
  )
}

export default Profile
