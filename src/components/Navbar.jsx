import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';


const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { navigate, isLogin, setIsLogin } = useAppContext();

    const handleLogin = () => {
        // setIsLogin(true);
        navigate('/login');
        setOpen(false)
    };

    const handleLogout = () => {
        setIsLogin(false);
        navigate('/');
        setOpen(false)
    };


    return (
        <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            <Link to="/" className="text-indigo-600 font-bold text-2xl tracking-wide hover:text-indigo-800 transition" >
                SMS
            </Link>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8">
                <Link to="/">Home</Link>
                <Link to="/allstudents">All Students</Link>
                {isLogin && (
                    <>
                        <Link to="/addstudents">Add Student</Link>
                        <Link to="/addmark">Add Mark</Link>
                        <Link to="/attendance">Attendance</Link>
                    </>
                )}
                {isLogin ? (
                    <button
                        onClick={handleLogout}
                        className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
                    >
                        LogOut
                    </button>
                ) : (
                    <button
                        onClick={handleLogin}
                        className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
                    >
                        Login
                    </button>
                )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
                onClick={() => setOpen(!open)}
                aria-label="Menu"
                className="sm:hidden"
            >
                <svg width="21" height="15" viewBox="0 0 21 15" fill="none">
                    <rect width="21" height="1.5" rx=".75" fill="#426287" />
                    <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
                    <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
                </svg>
            </button>

            {/* Mobile Menu */}
            <div
                className={`${open ? 'flex' : 'hidden'
                    } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-50`}
            >
                <Link onClick={() => setOpen(false)} to="/" className="block">Home</Link>
                <Link onClick={() => setOpen(false)} to="/allstudents" className="block">All Students</Link>
                {isLogin && (
                    <>
                        <Link onClick={() => setOpen(false)} to="/addstudents" className="block">Add Student</Link>
                        <Link onClick={() => setOpen(false)} to="/addmark" className="block">Add Mark</Link>
                        <Link onClick={() => setOpen(false)} to="/attendance" className="block">Attendance</Link>
                    </>
                )}
                {isLogin ? (
                    <button
                        onClick={handleLogout}
                        className="cursor-pointer px-6 py-2 mt-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm"
                    >
                        LogOut
                    </button>
                ) : (
                    <button
                        onClick={handleLogin}
                        className="cursor-pointer px-6 py-2 mt-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm"
                    >
                        Login
                    </button>
                )}
            </div>
        </nav>
    )
}

export default Navbar
