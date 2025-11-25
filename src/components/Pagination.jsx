import React from 'react'

export default function Pagination({ page, setPage, hasNext, hasPrev }){
  return (
    <div className="flex gap-2 mt-4">
      <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={!hasPrev} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
      <div className="px-3 py-1">Page {page}</div>
      <button onClick={() => setPage(p => p+1)} disabled={!hasNext} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
    </div>
  )
}