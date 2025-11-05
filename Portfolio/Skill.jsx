
import React from 'react'

const Skill = () => {
  return (
    <div>
      <h1 className="text-5xl font-bold mb-10">Skills</h1>
      <div className="grid grid-cols-2 gap-12 text-gray-300">
        <div>
          <h2 className="text-2xl mb-4 text-blue-400">Technical Skills</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-400">
            <li>HTML, CSS, JavaScript</li>
            <li>React.js / Tailwind CSS</li>
            <li>Figma (UI/UX Design)</li>
            <li>Responsive Web Design</li>
            <li>Basic API Integration</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl mb-4 text-blue-400">Soft Skills</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-400">
            <li>Creativity & Innovation</li>
            <li>Problem Solving</li>
            <li>Time Management</li>
            <li>Team Collaboration</li>
            <li>Attention to Detail</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Skill
