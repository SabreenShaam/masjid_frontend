import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { isAuthenticated, logout } from '../lib/auth'


export default function Header() {
    const nav = useNavigate()
    const handleLogout = () => {
    logout()
    nav('/')
    }
    return (
        <header className="bg-white shadow">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src="/logo192.png" className="h-10 w-10" alt="logo" />
                    <div>
                        <h1 className="text-xl font-semibold">Masjid Name</h1>
                        <div className="text-sm text-gray-500">Serving the community</div>
                    </div>
                </div>
                <nav className="flex items-center gap-4">
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                    {isAuthenticated() ? (
                        <>
                            <Link to="/admin">Admin</Link>
                            <button onClick={handleLogout} className="text-red-500">Logout</button>
                        </>
                    ) : (
                    <Link to="/login" className="px-3 py-1 bg-blue-600 text-white rounded">Admin Login</Link>
                    )}
                </nav>
            </div>
        </header>
    )
}