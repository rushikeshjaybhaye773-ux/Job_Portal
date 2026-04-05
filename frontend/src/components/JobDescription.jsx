import React, { useEffect, useState } from 'react'
import { Badge, MapPin, Briefcase, Clock, IndianRupee } from 'lucide-react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { setSingleJob } from '../redux/jobSlice'
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '../utils/constant'
import { toast } from 'sonner'
import ApplyJobModal from './ApplyJobModal'

const JobDescription = () => {
    const { singleJob } = useSelector(store => store.job);
    const { user } = useSelector(store => store.auth);
    const isInitiallyApplied = singleJob?.applications?.some(application => application.applicant === user?._id) || false;
    const [isApplied, setIsApplied] = useState(isInitiallyApplied);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const params = useParams();
    const jobId = params.id;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleOpenModal = () => {
        if (!user) {
            toast.error("You must be logged in to apply!");
            navigate("/login");
            return;
        }
        setIsModalOpen(true);
    };

    const applyJobHandler = async () => {
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, { withCredentials: true });
            if (res.data.success) {
                setIsApplied(true);
                const updatedSingleJob = { ...singleJob, applications: [...singleJob.applications, { applicant: user?._id }] }
                dispatch(setSingleJob(updatedSingleJob));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Error applying for job");
            throw error;
        }
    }

    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, { withCredentials: true });
                if (res.data.success) {
                    dispatch(setSingleJob(res.data.job));
                    setIsApplied(res.data.job.applications.some(application => application.applicant === user?._id));
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchSingleJob();
    }, [jobId, dispatch, user?._id]);

    return (
        <div className='max-w-7xl mx-auto my-10 px-4'>
            <div className='flex items-center justify-between gap-6 flex-wrap bg-white p-8 rounded-3xl shadow-sm border border-gray-100'>
                <div>
                    <h1 className='text-3xl font-extrabold text-gray-900'>{singleJob?.title}</h1>
                    <div className='flex items-center gap-3 mt-4 flex-wrap'>
                        <span className='px-4 py-1.5 rounded-full text-sm font-bold bg-blue-50 text-blue-700 border border-blue-100'>{singleJob?.position} Positions</span>
                        <span className='px-4 py-1.5 rounded-full text-sm font-bold bg-red-50 text-red-700 border border-red-100'>{singleJob?.jobType}</span>
                        <span className='px-4 py-1.5 rounded-full text-sm font-bold bg-purple-50 text-purple-700 border border-purple-100'>{singleJob?.salary} LPA</span>
                    </div>
                </div>
                <button
                    onClick={isApplied ? null : handleOpenModal}
                    disabled={isApplied}
                    className={`px-10 py-3.5 rounded-full font-bold text-lg shadow-md transition-all ${isApplied ? 'bg-gray-100 text-gray-500 cursor-not-allowed border border-gray-200' : 'bg-[#6A38C2] hover:bg-[#5b30a6] text-white shadow-[#6A38C2]/20 shadow-lg'}`}>
                    {isApplied ? 'Already Applied' : 'Apply Now'}
                </button>
            </div>

            <div className='mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10'>
                <div className='lg:col-span-2 space-y-10'>
                    <div className='bg-white p-8 rounded-3xl border border-gray-100 shadow-sm'>
                        <h1 className='text-2xl font-bold border-b border-gray-100 pb-4 mb-6'>Job Description</h1>
                        <p className='text-gray-600 leading-relaxed text-lg'>{singleJob?.description}</p>
                    </div>

                    <div className='bg-white p-8 rounded-3xl border border-gray-100 shadow-sm'>
                        <h1 className='text-2xl font-bold border-b border-gray-100 pb-4 mb-6'>Requirements</h1>
                        <ul className='space-y-3 list-disc list-inside text-gray-600 text-lg'>
                            {singleJob?.requirements.map((req, index) => (
                                <li key={index}>{req}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className='space-y-6'>
                    <div className='bg-white p-8 rounded-3xl border border-gray-100 shadow-sm'>
                        <h1 className='text-xl font-bold mb-6'>Role Details</h1>
                        <div className='space-y-5'>
                            <div className='flex items-center gap-3 text-gray-600'>
                                <Briefcase className='text-[#6A38C2]' size={20} />
                                <span className='font-bold text-gray-900'>Role:</span>
                                <span>{singleJob?.title}</span>
                            </div>
                            <div className='flex items-center gap-3 text-gray-600'>
                                <MapPin className='text-[#6A38C2]' size={20} />
                                <span className='font-bold text-gray-900'>Location:</span>
                                <span>{singleJob?.location}</span>
                            </div>
                            <div className='flex items-center gap-3 text-gray-600'>
                                <IndianRupee className='text-[#6A38C2]' size={20} />
                                <span className='font-bold text-gray-900'>Salary:</span>
                                <span>{singleJob?.salary} LPA</span>
                            </div>
                            <div className='flex items-center gap-3 text-gray-600'>
                                <Clock className='text-[#6A38C2]' size={20} />
                                <span className='font-bold text-gray-900'>Posted Date:</span>
                                <span>{singleJob?.createdAt.split("T")[0]}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <ApplyJobModal 
                open={isModalOpen} 
                setOpen={setIsModalOpen} 
                onApply={applyJobHandler} 
                job={singleJob} 
            />
        </div>
    )
}

export default JobDescription
