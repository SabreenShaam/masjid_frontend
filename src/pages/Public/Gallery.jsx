import React, {useEffect, useState} from 'react'
import api from '../../api/axios'

export default function Gallery(){
  const [items, setItems] = useState([])
  useEffect(()=>{api.get('/gallery/').then(r=>setItems(r.data))},[])
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl mb-4">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map(g => (
          <div key={g.id} className="">
            <img src={g.image} alt={g.caption} className="w-full h-40 object-cover rounded" />
            <div className="text-sm mt-1">{g.caption}</div>
          </div>
        ))}
      </div>
    </div>
  )
}