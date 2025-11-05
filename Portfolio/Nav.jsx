
import React from 'react'
import { FaInstagram, FaGithub, FaLinkedin,FaYoutube } from "react-icons/fa";

const Nav = () => {
  return (
    <div className='flex items-center justify-between py-6 px-40 fixed top-0 right-0 left-0 z-10 bg-gray-900'>
      <h1 className="text-3xl font-bold text-gray-200 tracking-wide">Portfolio</h1>
      <div id='Ram' className='flex items-center gap-10 text-lg '>
        <a href="#home" className="hover:text-gray-400 transition relative">Home</a>
        <a href="#about" className="hover:text-gray-400 transition relative">About</a>
        <a href="#skills" className="hover:text-gray-400 transition relative">Skills</a>
        <a href="#contact" className="hover:text-gray-400 transition relative">Contact</a>
      </div>
      <div className='flex items-center gap-6 text-2xl'>
        <a href="https://instagram.com" target="_blank"><FaInstagram /></a>
        <a href="https://github.com" target="_blank"><FaGithub /></a>
        <a href="https://linkedin.com" target="_blank"><FaLinkedin /></a>
        <a href="https://youtube.com" target="_blank" className='text-3xl'><FaYoutube /></a>
      </div>
    </div>
  )
}

export default Nav
