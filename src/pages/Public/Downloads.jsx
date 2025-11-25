import React, {useEffect, useState} from 'react'
import api from '../../api/axios'

export default function Downloads(){
  const [items, setItems] = useState([])
  useEffect(()=>{api.get('/downloads/').then(r=>setItems(r.data))},[])
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl mb-4">Downloads</h2>
      <ul className="list-disc pl-5">
        {items.map(d => (
          <li key={d.id}><a href={d.file} className="text-blue-600">{d.caption}</a></li>
        ))}
      </ul>
    </div>
  )
}