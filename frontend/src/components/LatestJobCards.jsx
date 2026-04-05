import React from 'react'
import { Badge } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();
    return (
        <div 
            onClick={() => navigate(`/description/${job?._id}`)}
            className='p-5 rounded-2xl shadow-sm bg-white border border-gray-100 cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'
        >
            <div>
                <h1 className='font-bold text-lg text-gray-900'>{job?.company?.name || "Company Name"}</h1>
                <p className='text-sm text-gray-400'>India</p>
            </div>
            <div>
                <h1 className='font-bold text-xl my-3 text-gray-900'>{job?.title}</h1>
                <p className='text-sm text-gray-500 line-clamp-2'>{job?.description}</p>
            </div>
            <div className='flex items-center gap-3 mt-5 flex-wrap'>
                <span className='px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100'>{job?.position} Positions</span>
                <span className='px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-100'>{job?.jobType}</span>
                <span className='px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-100'>{job?.salary} LPA</span>
            </div>
        </div>
    )
}

export default LatestJobCards
