import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '../../redux/authSlice'
import { Loader2 } from 'lucide-react'
import { USER_API_END_POINT } from '../../utils/constant'

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "",
    });
    const { loading } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                navigate("/");
            }
        } catch (error) {
            console.log(error);
        } finally {
            dispatch(setLoading(false));
        }
    }

    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form onSubmit={submitHandler} className='w-full md:w-1/2 border border-gray-200 rounded-2xl p-8 my-10 shadow-lg bg-white'>
                    <h1 className='font-bold text-2xl mb-6 text-gray-900'>Welcome Back</h1>
                    <div className='flex flex-col gap-4'>
                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Email Address</label>
                            <input
                                type="email"
                                value={input.email}
                                name="email"
                                onChange={changeEventHandler}
                                placeholder="richard@example.com"
                                className='px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-[#6A38C2] transition-all'
                                required
                            />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Password</label>
                            <input
                                type="password"
                                value={input.password}
                                name="password"
                                onChange={changeEventHandler}
                                placeholder="••••••••"
                                className='px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-[#6A38C2] transition-all'
                                required
                            />
                        </div>
                        <div className='flex items-center justify-between mt-2'>
                            <div className='flex items-center gap-6'>
                                <div className='flex items-center gap-2'>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="student"
                                        checked={input.role === 'student'}
                                        onChange={changeEventHandler}
                                        className='cursor-pointer accent-[#6A38C2]'
                                        required
                                    />
                                    <label className='text-sm cursor-pointer'>Student</label>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="recruiter"
                                        checked={input.role === 'recruiter'}
                                        onChange={changeEventHandler}
                                        className='cursor-pointer accent-[#6A38C2]'
                                        required
                                    />
                                    <label className='text-sm cursor-pointer'>Recruiter</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    {
                        loading ? (
                            <button className='w-full my-6 bg-[#6A38C2] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2'>
                                <Loader2 className='animate-spin h-5 w-5' /> Please wait
                            </button>
                        ) : (
                            <button type='submit' className='w-full my-6 bg-[#6A38C2] text-white py-3 rounded-lg font-bold hover:bg-[#5b30a6] transition-colors shadow-md'>
                                Login
                            </button>
                        )
                    }
                    <span className='text-sm text-gray-500'>
                        Don't have an account? <Link to="/signup" className='text-blue-600 hover:underline'>Signup</Link>
                    </span>
                </form>
            </div>
        </div>
    )
}

export default Login
