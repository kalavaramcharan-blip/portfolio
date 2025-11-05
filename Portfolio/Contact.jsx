
import React from 'react'
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="max-w-2xl">
      <h1 className="text-5xl font-bold mb-8">Contact</h1>
      <p className="text-gray-400 mb-4 flex items-center gap-3">
        <FaPhoneAlt className="text-blue-400" /> +91 6302338725
      </p>
      <p className="text-gray-400 mb-10 flex items-center gap-3">
        <FaEnvelope className="text-blue-400" /> kalavaramcharan8725@gmail.com
      </p>
      <p className="text-gray-500">
        I’m open to collaborations and freelance work. Feel free to reach out — I’d love to build
        something amazing together!
      </p>
    </div>
  )
}

export default Contact
