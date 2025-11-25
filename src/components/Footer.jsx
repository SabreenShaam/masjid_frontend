import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-gray-800 text-white mt-8">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
        <div className="text-sm">© {new Date().getFullYear()} Masjid Name. All rights reserved.</div>
        <div className="flex gap-3 mt-3 md:mt-0">
          <a href="#" aria-label="facebook">FB</a>
          <a href="#" aria-label="twitter">TW</a>
          <a href="#" aria-label="youtube">YT</a>
          <a href="#" aria-label="whatsapp">WA</a>
        </div>
      </div>
    </footer>
  )
}