import React, {useEffect, useState} from 'react'
import { Link } from "react-router-dom";
import api from '../../../api/axios'
import Pagination from '../../../components/Pagination'

const DEFAULT_FIELDS = ['no','member_id','subscription_id','name','nic_number','telephone','marital_status']

export default function MemberList(){
  const [members, setMembers] = useState([])
  const [page, setPage] = useState(1)
  const [pageInfo, setPageInfo] = useState({})
  const [columns, setColumns] = useState(DEFAULT_FIELDS)
  const [filters, setFilters] = useState({ subscription_id:'', name:'', nic_number:'', marital_status:'' })

  useEffect(()=>{fetchMembers()},[page, filters])

  async function fetchMembers(){
    const params = { page }
    if (filters.name) params.name = filters.name
    if (filters.subscription_id) params.subscription_id = filters.subscription_id
    if (filters.nic_number) params.nic_number = filters.nic_number
    if (filters.marital_status) params.marital_status = filters.marital_status
    const res = await api.get('/members/', { params })
    setMembers(res.data.results || res.data)
    setPageInfo({ next: res.data.next, prev: res.data.previous })
  }

  function toggleColumn(col){ 
    setColumns(prev => prev.includes(col) ? prev.filter(c=>c!==col) : [...prev,col]) 
  }

  function exportCSV(){
    const fparam = columns.join(',')
    window.location = `/api/members/export_csv/?fields=${encodeURIComponent(fparam)}`
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this member?")) {
      return;
    }
  
    try {
      await api.delete(`/members/${id}/`);
      alert("Member deleted successfully");
      fetchMembers();  // refresh list
    } catch (err) {
      console.error(err);
      alert("Failed to delete member");
    }
  }  

  return (
    <div className="container mx-auto p-4">
      
      {/* HEADER + ADD BUTTON */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Members</h2>

        <Link
          to="/admin/members/new"
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          + Add New Member
        </Link>
      </div>

      {/* FILTERS */}
      <div className="mb-3 flex gap-2 flex-wrap">
        <input 
          placeholder="Name" 
          className="border p-2" 
          value={filters.name} 
          onChange={e=>setFilters({...filters,name:e.target.value})} 
        />

        <input 
          placeholder="Subscription ID" 
          className="border p-2" 
          value={filters.subscription_id} 
          onChange={e=>setFilters({...filters,subscription_id:e.target.value})} 
        />

        <select 
          value={filters.marital_status} 
          onChange={e=>setFilters({...filters,marital_status:e.target.value})} 
          className="border p-2"
        >
          <option value="">All</option>
          <option value="married">Married</option>
          <option value="widowed">Widowed</option>
        </select>

        <button 
          onClick={exportCSV} 
          className="px-3 py-1 bg-green-600 text-white rounded"
        >
          Export CSV
        </button>
      </div>

      {/* COLUMN TOGGLE */}
      <div className="mb-2">
        <span className="mr-2">Columns:</span>
        {DEFAULT_FIELDS.map(col => (
          <label key={col} className="mr-2">
            <input 
              type="checkbox" 
              checked={columns.includes(col)} 
              onChange={()=>toggleColumn(col)} 
            /> {col}
          </label>
        ))}
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead>
            <tr>
              {columns.map(c=> 
                <th key={c} className="border px-2 py-1 text-left">{c}</th>
              )}
              <th className="border px-2 py-1">Actions</th>
            </tr>
          </thead>

          <tbody>
            {members.map(m => (
              <tr key={m.no}>
                {columns.map(col => 
                  <td key={col} className="border px-2 py-1">{m[col]}</td>
                )}
                {/* <td className="border px-2 py-1">Edit | Delete</td> */}
                  <td className="border px-2 py-1 flex gap-2">

                    {/* EDIT */}
                    <Link 
                      to={`/admin/members/${m.no}`} 
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>

                    {/* DELETE */}
                    <button
                      onClick={() => handleDelete(m.no)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>

                  </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination 
        page={page} 
        setPage={setPage} 
        hasNext={!!pageInfo.next} 
        hasPrev={!!pageInfo.prev} 
      />
    </div>
  )
}
