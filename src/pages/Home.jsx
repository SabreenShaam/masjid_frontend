import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Home(){
  const [news, setNews] = useState([])
  useEffect(()=>{
    (async ()=>{
      try{
        const res = await api.get('/news/?page=1')
        setNews(res.data.results || res.data)
      }catch(e){console.error(e)}
    })()
  },[])

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold mb-4">Latest News</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {news.map(n => (
          <div key={n.id} className="border rounded p-3">
            {n.image && <img src={n.image} alt="news" className="w-full h-40 object-cover mb-2" />}
            <h3 className="font-semibold">{n.title}</h3>
            <p className="text-sm text-gray-500">{new Date(n.published_at).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  )
}