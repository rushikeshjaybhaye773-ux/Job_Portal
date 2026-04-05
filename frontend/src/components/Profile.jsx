import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Contact, Mail, Pen } from 'lucide-react'
import AppliedJobTable from './AppliedJobTable'
import { useSelector } from 'react-redux'

// const skills = ["Html", "Css", "Javascript", "Reactjs"]
const isResume = true;

const Profile = () => {
    const [open, setOpen] = useState(false);
    const {user} = useSelector(store=>store.auth);

    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar />
            <div className='max-w-4xl mx-auto bg-white border border-gray-100 rounded-3xl my-10 p-10 shadow-sm'>
                <div className='flex justify-between items-start'>
                    <div className='flex items-center gap-6'>
                        <img
                            src={user?.profile?.profilePhoto || "https://www.shutterstock.com/image-vector/circle-logo-vector-design-illustration-600nw-2121703649.jpg"}
                            className='w-24 h-24 rounded-2xl object-cover border-4 border-gray-50'
                            alt="profile"
                        />
                        <div>
                            <h1 className='font-bold text-2xl text-gray-900'>{user?.fullname}</h1>
                            <p className='text-gray-500 mt-1'>{user?.profile?.bio || "No Bio added yet."}</p>
                        </div>
                    </div>
                    <button onClick={() => setOpen(true)} className='p-2 rounded-full hover:bg-gray-50 border border-gray-100 transition-colors'>
                        <Pen size={18} />
                    </button>
                </div>
                
                <div className='my-10 space-y-4'>
                    <div className='flex items-center gap-4 text-gray-600'>
                        <Mail className='text-[#6A38C2]' size={20} />
                        <span className='font-medium'>{user?.email}</span>
                    </div>
                    <div className='flex items-center gap-4 text-gray-600'>
                        <Contact className='text-[#6A38C2]' size={20} />
                        <span className='font-medium'>{user?.phoneNumber}</span>
                    </div>
                </div>

                <div className='my-10'>
                    <h1 className='text-xl font-bold mb-4'>Skills</h1>
                    <div className='flex items-center gap-3 flex-wrap'>
                        {
                            user?.profile?.skills.length !== 0 ? user?.profile?.skills.map((item, index) => (
                                <span key={index} className='px-4 py-1.5 rounded-full bg-black text-white text-sm font-medium'>
                                    {item}
                                </span>
                            )) : <span>NA</span>
                        }
                    </div>
                </div>

                <div className='grid w-full max-w-sm items-center gap-1.5'>
                    <label className='text-md font-bold'>Resume</label>
                    {
                        isResume ? <a target='blank' href={user?.profile?.resume} className='text-blue-500 w-full hover:underline cursor-pointer font-medium'>{user?.profile?.resumeOriginalName}</a> : <span>NA</span>
                    }
                </div>
            </div>

            <div className='max-w-4xl mx-auto bg-white border border-gray-100 rounded-3xl p-10 mb-10 shadow-sm'>
                <h1 className='font-bold text-xl mb-6'>Applied Jobs</h1>
                <AppliedJobTable />
            </div>
            {/* UpdateProfileModal would be here */}
        </div>
    )
}

export default Profile
