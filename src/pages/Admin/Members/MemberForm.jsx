import React, {useState, useEffect} from 'react'
import api from '../../../api/axios'
import { useNavigate, useParams } from 'react-router-dom'

export default function MemberForm(){
  const { id } = useParams()
  const nav = useNavigate()
  const [form, setForm] = useState({ member_id:'', subscription_id:'', subscription_eligible:false, subscription_amount:0, name:'', nic_number:'', address:'', telephone:'', family_members_count:1, marital_status:'married' })

  useEffect(()=>{ if (id) api.get(`/members/${id}/`).then(r=>setForm(r.data)) },[id])

  async function submit(e){
    e.preventDefault()
    try{
      if (id) await api.put(`/members/${id}/`, form)
      else await api.post('/members/', form)
      nav('/admin/members')
    }catch(e){console.error(e)}
  }

  return (
    <div className="container mx-auto p-4 max-w-xl">
      <h2 className="text-xl mb-4">{id? 'Edit' : 'Add'} Member</h2>
      <form onSubmit={submit} className="grid gap-2">
        <input className="p-2 border" placeholder="Member ID" value={form.member_id} onChange={e=>setForm({...form,member_id:e.target.value})} />
        <input className="p-2 border" placeholder="Subscription ID" value={form.subscription_id} onChange={e=>setForm({...form,subscription_id:e.target.value})} />
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.subscription_eligible} onChange={e=>setForm({...form,subscription_eligible:e.target.checked})} /> Eligible for subscription</label>
        <input className="p-2 border" placeholder="Subscription Amount" value={form.subscription_amount} onChange={e=>setForm({...form,subscription_amount:e.target.value})} />
        <input className="p-2 border" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="p-2 border" placeholder="NIC" value={form.nic_number} onChange={e=>setForm({...form,nic_number:e.target.value})} />
        <textarea className="p-2 border" placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
        <input className="p-2 border" placeholder="Telephone" value={form.telephone} onChange={e=>setForm({...form,telephone:e.target.value})} />
        <input className="p-2 border" placeholder="Family Members Count" value={form.family_members_count} onChange={e=>setForm({...form,family_members_count:e.target.value})} />
        <select className="p-2 border" value={form.marital_status} onChange={e=>setForm({...form,marital_status:e.target.value})}>
          <option value="married">Married</option>
          <option value="widowed">Widowed</option>
        </select>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
          <button type="button" onClick={()=>nav('/admin/members')} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  )
}
