import React from 'react'

function About() {
  return (
    <div className="w-full min-h-screen bg-black text-white flex items-start justify-start ">
      <div className="bg-gray-900 rounded-xl p-10 m-10 w-full md:w-1/2 space-y-9">
        <h1 className="text-3xl font-extrabold">About</h1>

        <ul className="space-y-6 list-disc list-inside">
          <li>Frontend Developer</li>
          <li>Backend Developer</li>
          <li>Database Developer</li>
        </ul>
      </div>
    </div>
  )
}

export default About
