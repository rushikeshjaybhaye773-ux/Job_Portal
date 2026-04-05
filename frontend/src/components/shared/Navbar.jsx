import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { User, LogOut, Briefcase } from 'lucide-react'
import { setUser } from '../../redux/authSlice'
import axios from 'axios'
import { useState } from 'react'
import { USER_API_END_POINT } from '../../utils/constant'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, {
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className='bg-white border-b border-gray-100 sticky top-0 z-50'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4 md:px-8'>
                <div>
                    <Link to="/">
                        <h1 className='text-2xl font-bold text-[#F83002]'>Job<span className='text-gray-900'>Hunt</span></h1>
                    </Link>
                </div>
                <div className='flex items-center gap-12'>
                    <ul className='hidden md:flex font-medium items-center gap-8'>
                        <li><Link to="/" className='hover:text-[#F83002] transition-colors'>Home</Link></li>
                        <li><Link to="/jobs" className='hover:text-[#F83002] transition-colors'>Jobs</Link></li>
                        <li><Link to="/browse" className='hover:text-[#F83002] transition-colors'>Browse</Link></li>
                    </ul>
                    {
                        !user ? (
                            <div className='flex items-center gap-4'>
                                <Link to="/login">
                                    <button className='px-5 py-2 rounded-full border border-gray-200 font-medium hover:bg-gray-50 transition-colors'>Login</button>
                                </Link>
                                <Link to="/signup">
                                    <button className='px-5 py-2 rounded-full bg-[#F83002] text-white font-medium hover:bg-[#d02802] transition-colors shadow-sm'>Signup</button>
                                </Link>
                            </div>
                        ) : (
                            <div className='relative'>
                                <div 
                                    className='flex items-center gap-2 cursor-pointer'
                                    onClick={() => setOpen(!open)}
                                >
                                    <img 
                                        src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} 
                                        alt="profile" 
                                        className='w-9 h-9 rounded-full object-cover border border-gray-200'
                                    />
                                </div>
                                {
                                    open && (
                                        <div className='absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2'>
                                            <div className='px-4 py-3 border-b border-gray-50'>
                                                <p className='font-bold text-gray-900'>{user?.fullname}</p>
                                                <p className='text-sm text-gray-400 truncate'>{user?.email}</p>
                                            </div>
                                            <div className='py-1 text-gray-600'>
                                                <Link to="/profile" className='flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors'>
                                                    <User size={18} />
                                                    <span>View Profile</span>
                                                </Link>
                                                <div onClick={logoutHandler} className='flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer text-red-500'>
                                                    <LogOut size={18} />
                                                    <span>Logout</span>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                }
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default Navbar
