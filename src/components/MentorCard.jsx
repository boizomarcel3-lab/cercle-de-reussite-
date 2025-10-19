import React from 'react'

export default function MentorCard({ mentor, onChat }){
  return (
    <div className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 text-white flex items-center justify-center font-bold">{mentor.name.split(' ').map(n=>n[0]).join('')}</div>
        <div className="flex-1">
          <div className="font-semibold">{mentor.name}</div>
          <div className="text-xs text-gray-500">{mentor.role}</div>
        </div>
        <button onClick={onChat} className="px-3 py-1 bg-orange-400 text-white rounded">Discuter</button>
      </div>
      <p className="mt-3 text-sm text-gray-600">{mentor.desc}</p>
    </div>
  )
}
