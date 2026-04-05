import React, { useState } from 'react';
import { X, FileText, CheckCircle2, Upload } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { USER_API_END_POINT } from '../utils/constant';
import { setUser } from '../redux/authSlice';
import { toast } from 'sonner';

const ApplyJobModal = ({ open, setOpen, onApply, job }) => {
    const { user } = useSelector(store => store.auth);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [file, setFile] = useState(null);
    const dispatch = useDispatch();

    if (!user) return null;

    const fileChangeHandler = (e) => {
        setFile(e.target.files?.[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            // Handle Resume Upload if a new file is attached
            if (file) {
                const formData = new FormData();
                formData.append("file", file);
                
                const res = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    },
                    withCredentials: true
                });

                if (res.data.success) {
                    dispatch(setUser(res.data.user)); // Update Redux with new resume URL
                    toast.success("Resume attached successfully.");
                }
            } else if (!user?.profile?.resume) {
                toast.error("Please attach a resume before applying.");
                setIsSubmitting(false);
                return;
            }

            // Execute Application Process
            await onApply();
            setOpen(false);
            setFile(null); // Reset after success
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Failed to process application");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
                    <motion.div 
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative"
                    >
                        <div className="flex justify-between items-center p-6 border-b border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-900">Review Application</h2>
                            <button 
                                onClick={() => setOpen(false)}
                                className="p-2 bg-gray-50 text-gray-400 hover:text-gray-900 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                                <h3 className="text-sm font-semibold text-blue-800 mb-1">Applying for:</h3>
                                <p className="font-bold text-lg text-gray-900">{job?.title}</p>
                                <p className="text-sm text-gray-600">{job?.company?.name || "Company Name"}</p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                                    <input 
                                        type="text" 
                                        disabled
                                        value={user?.fullname} 
                                        className="w-full mt-1.5 px-4 py-3 bg-gray-50 border border-gray-200 text-gray-600 rounded-xl focus:outline-none"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-bold text-gray-700">Email Address</label>
                                        <input 
                                            type="email" 
                                            disabled
                                            value={user?.email} 
                                            className="w-full mt-1.5 px-4 py-3 bg-gray-50 border border-gray-200 text-gray-600 rounded-xl focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-bold text-gray-700">Phone Number</label>
                                        <input 
                                            type="text" 
                                            disabled
                                            value={user?.phoneNumber} 
                                            className="w-full mt-1.5 px-4 py-3 bg-gray-50 border border-gray-200 text-gray-600 rounded-xl focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-gray-700 mb-2 block">Resume Attachment</label>
                                    {user?.profile?.resume && !file ? (
                                        <div className="flex items-center justify-between bg-green-50/50 border border-green-100 p-4 rounded-xl">
                                            <div className="flex flex-col">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-white rounded-lg shadow-sm text-green-600">
                                                        <FileText size={20} />
                                                    </div>
                                                    <div>
                                                        <a target="_blank" rel="noreferrer" href={user?.profile?.resume} className="font-semibold text-green-700 hover:underline">
                                                            {user?.profile?.resumeOriginalName || "Resume Document"}
                                                        </a>
                                                        <p className="text-xs text-green-600/70">Verified from your profile</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <label className="cursor-pointer text-xs font-bold text-blue-600 hover:text-blue-800 flex flex-col items-center">
                                                <Upload size={18} />
                                                Update
                                                <input accept="application/pdf" type="file" onChange={fileChangeHandler} className="hidden" />
                                            </label>
                                        </div>
                                    ) : (
                                        <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                                            <div className="text-sm text-gray-600 w-full">
                                                <label className="flex items-center gap-2 cursor-pointer text-blue-600 font-bold hover:underline mb-2">
                                                    <Upload size={16} /> 
                                                    {file ? "Change File" : "Upload Resume (PDF)"}
                                                    <input accept="application/pdf" type="file" onChange={fileChangeHandler} className="hidden" />
                                                </label>
                                                {file ? (
                                                    <div className="flex items-center gap-2 text-green-600 font-medium">
                                                        <CheckCircle2 size={16} /> {file.name}
                                                    </div>
                                                ) : (
                                                    <span className="text-xs text-gray-400">Required: You must attach a resume.</span>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            <div className="pt-4 border-t border-gray-100">
                                <button 
                                    disabled={isSubmitting || (!file && !user?.profile?.resume)}
                                    type="submit" 
                                    className="w-full py-3.5 bg-[#6A38C2] hover:bg-[#5b30a6] text-white font-bold rounded-xl shadow-lg shadow-[#6A38C2]/20 transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:filter-grayscale"
                                >
                                    {isSubmitting ? 'Uploading & Applying...' : 'Confirm & Apply'}
                                </button>
                                <p className="text-center text-xs text-gray-400 mt-3">
                                    By applying, you agree to share your profile information.
                                </p>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ApplyJobModal;
