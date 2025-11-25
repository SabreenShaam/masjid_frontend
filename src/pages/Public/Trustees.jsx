import React, {useEffect, useState} from 'react'
import api from '../../api/axios'

export default function Trustees(){
  const [items, setItems] = useState([])
  useEffect(()=>{api.get('/trustees/').then(r=>setItems(r.data))},[])
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl mb-4">Trustees</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map(t => (
          <div key={t.id} className="border p-3 rounded">
            {t.image && <img src={t.image} alt={t.name} className="h-40 w-full object-cover" />}
            <h3 className="font-semibold mt-2">{t.name}</h3>
            <div className="text-sm text-gray-600">{t.designation}</div>
            <div className="text-sm">{t.email}</div>
          </div>
        ))}
      </div>
    </div>
  )
}