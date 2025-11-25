import React, {useState} from 'react'
import api from '../../api/axios'

export default function Contact(){
  const [form, setForm] = useState({name:'',email:'',message:''})
  const [ok, setOk] = useState(null)
  const submit = async e =>{
    e.preventDefault()
    try{
      await api.post('/contact/', form)
      setOk(true)
    }catch(e){setOk(false)}
  }
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl mb-4">Contact</h2>
      {ok===true && <div className="text-green-600">Message sent</div>}
      {ok===false && <div className="text-red-600">Error</div>}
      <form onSubmit={submit} className="max-w-lg">
        <input className="w-full p-2 border mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="w-full p-2 border mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <textarea className="w-full p-2 border mb-2" placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </form>
    </div>
  )
}