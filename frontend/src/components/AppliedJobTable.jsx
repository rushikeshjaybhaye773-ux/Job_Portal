import React from 'react'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
    const {allAppliedJobs} = useSelector(store=>store.job);
    return (
        <div className='overflow-x-auto'>
            <table className='w-full text-left'>
                <thead>
                    <tr className='border-b border-gray-100'>
                        <th className='py-4 font-bold text-gray-900'>Date</th>
                        <th className='py-4 font-bold text-gray-900'>Job Role</th>
                        <th className='py-4 font-bold text-gray-900'>Company</th>
                        <th className='py-4 font-bold text-gray-900 text-right'>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        allAppliedJobs.length <= 0 ? <span>You haven't applied any job yet.</span> : allAppliedJobs.map((appliedJob) => (
                            <tr key={appliedJob._id} className='border-b border-gray-50 hover:bg-gray-50 transition-colors'>
                                <td className='py-4 text-gray-500'>{appliedJob.createdAt?.split("T")[0]}</td>
                                <td className='py-4 font-medium text-gray-900'>{appliedJob.job?.title}</td>
                                <td className='py-4 text-gray-600'>{appliedJob.job?.company?.name}</td>
                                <td className='py-4 text-right'>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${appliedJob.status === 'rejected' ? 'bg-red-50 text-red-600' : appliedJob.status === 'pending' ? 'bg-gray-100 text-gray-600' : 'bg-green-50 text-green-600'}`}>
                                        {appliedJob.status}
                                    </span>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default AppliedJobTable
