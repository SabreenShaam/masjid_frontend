import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Trustees from './pages/Public/Trustees'
import Staff from './pages/Public/Staff'
import Gallery from './pages/Public/Gallery'
import Downloads from './pages/Public/Downloads'
import About from './pages/Public/About'
import Contact from './pages/Public/Contact'
import Login from './pages/Auth/Login'
import Dashboard from './pages/Admin/Dashboard'
import MemberList from './pages/Admin/Members/MemberList'
import MemberForm from './pages/Admin/Members/MemberForm'
import Subscriptions from './pages/Admin/Subscriptions/Subscriptions'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './layouts/AdminLayout'
import SubscriptionForm from './pages/Admin/Subscriptions/SubscriptionForm'

export default function App(){
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/trustees' element={<Trustees/>} />
          <Route path='/staff' element={<Staff/>} />
          {/* <Route path='/gallery' element={<Gallery/>} /> */}
          {/* <Route path='/downloads' element={<Downloads/>} /> */}
          <Route path='/about' element={<About/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/login' element={<Login/>} />
{/* 
          <Route path='/admin' element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
          <Route path='/admin/members' element={<ProtectedRoute><MemberList/></ProtectedRoute>} />
          <Route path='/admin/members/new' element={<ProtectedRoute><MemberForm/></ProtectedRoute>} />
          <Route path='/admin/members/:id' element={<ProtectedRoute><MemberForm/></ProtectedRoute>} />
          <Route path='/admin/subscriptions' element={<ProtectedRoute><Subscriptions/></ProtectedRoute>} /> */}

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="members" element={<MemberList />} />

            <Route path="members/new" element={<MemberForm />} />
            <Route path="members/:id" element={<MemberForm />} />
            

            <Route path="subscriptions" element={<Subscriptions />} />
            <Route path="subscriptions/new" element={<SubscriptionForm/>} />
            <Route path="subscriptions/:id" element={<SubscriptionForm/>} />

            <Route path="gallery" element={<Gallery />} />
            <Route path="downloads" element={<Downloads />} />
          </Route>

        </Routes>
      </main>
      <Footer />
    </div>
  )
}