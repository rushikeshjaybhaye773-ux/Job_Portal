import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '../../redux/authSlice'
import { Loader2 } from 'lucide-react'
import { USER_API_END_POINT } from '../../utils/constant'

const Signup = () => {
    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: ""
    });
    const { loading } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                headers: { 'Content-Type': "multipart/form-data" },
                withCredentials: true,
            });
            if (res.data.success) {
                navigate("/login");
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
                    <h1 className='font-bold text-2xl mb-6 text-[#F83002]'>Create Account</h1>
                    <div className='flex flex-col gap-4'>
                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Full Name</label>
                            <input
                                type="text"
                                value={input.fullname}
                                name="fullname"
                                onChange={changeEventHandler}
                                placeholder="Richard Doe"
                                className='px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-[#F83002]'
                                required
                            />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Email Address</label>
                            <input
                                type="email"
                                value={input.email}
                                name="email"
                                onChange={changeEventHandler}
                                placeholder="richard@example.com"
                                className='px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-[#F83002]'
                                required
                            />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Phone Number</label>
                            <input
                                type="text"
                                value={input.phoneNumber}
                                name="phoneNumber"
                                onChange={changeEventHandler}
                                placeholder="1234567890"
                                className='px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-[#F83002]'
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
                                className='px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-[#F83002]'
                                required
                            />
                        </div>
                        <div className='flex flex-col md:flex-row items-center justify-between gap-6 mt-2'>
                            <div className='flex items-center gap-6'>
                                <div className='flex items-center gap-2'>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="student"
                                        checked={input.role === 'student'}
                                        onChange={changeEventHandler}
                                        className='cursor-pointer accent-[#F83002]'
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
                                        className='cursor-pointer accent-[#F83002]'
                                        required
                                    />
                                    <label className='text-sm cursor-pointer'>Recruiter</label>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <label className='text-sm font-medium text-gray-700'>Profile Photo</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={changeFileHandler}
                                    className='cursor-pointer text-xs'
                                />
                            </div>
                        </div>
                    </div>
                    {
                        loading ? (
                            <button className='w-full my-6 bg-[#F83002] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2'>
                                <Loader2 className='animate-spin h-5 w-5' /> Please wait
                            </button>
                        ) : (
                            <button type='submit' className='w-full my-6 bg-[#F83002] text-white py-3 rounded-lg font-bold hover:bg-[#d02802] transition-colors shadow-md'>
                                Signup
                            </button>
                        )
                    }
                    <span className='text-sm text-gray-500'>
                        Already have an account? <Link to="/login" className='text-blue-600 hover:underline'>Login</Link>
                    </span>
                </form>
            </div>
        </div>
    )
}

export default Signup
