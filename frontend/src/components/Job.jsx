import React from 'react'
import { Briefcase, MapPin, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Job = ({ job }) => {
    const navigate = useNavigate();
    // const jobId = "lskdfgls";

    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const timeDifference = currentTime - createdAt;
        return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
    }

    return (
        <div className='p-6 rounded-2xl shadow-sm bg-white border border-gray-100 hover:shadow-xl transition-all duration-300'>
            <div className='flex items-center justify-between'>
                <p className='text-xs text-gray-400'>{daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}</p>
                <button className='text-gray-400 hover:text-[#6A38C2] transition-colors'>
                    <svg className='h-5 w-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z' />
                    </svg>
                </button>
            </div>

            <div className='flex items-center gap-4 my-4'>
                <div className='p-2 rounded-xl bg-gray-50 border border-gray-100'>
                    <img className='w-10 h-10 object-contain' src={job?.company?.logo || "https://www.shutterstock.com/image-vector/circle-logo-vector-design-illustration-600nw-2121703649.jpg"} alt="logo" />
                </div>
                <div>
                    <h1 className='font-bold text-lg text-gray-900'>{job?.company?.name}</h1>
                    <p className='text-xs text-gray-500'>India</p>
                </div>
            </div>

            <div>
                <h1 className='font-bold text-xl my-3 text-gray-900 line-clamp-1'>{job?.title}</h1>
                <p className='text-sm text-gray-500 line-clamp-2 h-10'>{job?.description}</p>
            </div>

            <div className='flex items-center gap-3 mt-6 flex-wrap'>
                <span className='px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100'>{job?.position} Positions</span>
                <span className='px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-100'>{job?.jobType}</span>
                <span className='px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-100'>{job?.salary} LPA</span>
            </div>

            <div className='flex items-center gap-4 mt-8'>
                <button 
                    onClick={() => navigate(`/description/${job?._id}`)} 
                    className='flex-1 py-2.5 rounded-full border border-gray-200 font-bold text-sm hover:bg-gray-50 transition-colors'
                >
                    Details
                </button>
                <button className='flex-1 py-2.5 rounded-full bg-[#6A38C2] text-white font-bold text-sm hover:bg-[#5b30a6] transition-colors shadow-sm'>
                    Save For Later
                </button>
            </div>
        </div>
    )
}

export default Job
