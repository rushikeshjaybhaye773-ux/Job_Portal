import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'

const Jobs = () => {
    const { allJobs, searchedQuery, filterQuery } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] = useState(allJobs);

    useEffect(() => {
        let filteredJobs = allJobs;

        if (searchedQuery) {
            filteredJobs = filteredJobs.filter((job) => {
                return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.location.toLowerCase().includes(searchedQuery.toLowerCase());
            });
        }

        if (filterQuery) {
            filteredJobs = filteredJobs.filter((job) => {
                let matchLocation = true;
                let matchIndustry = true;
                let matchSalary = true;

                if (filterQuery.Location) {
                    matchLocation = job.location.toLowerCase().includes(filterQuery.Location.toLowerCase());
                }

                if (filterQuery.Industry) {
                    matchIndustry = job.title.toLowerCase().includes(filterQuery.Industry.toLowerCase()) || 
                                    job.description.toLowerCase().includes(filterQuery.Industry.toLowerCase());
                }

                if (filterQuery.Salary) {
                    if (filterQuery.Salary === "0-40k") {
                        matchSalary = job.salary >= 0 && job.salary <= 40000;
                    } else if (filterQuery.Salary === "42-1lakh") {
                        matchSalary = job.salary >= 42000 && job.salary <= 100000;
                    } else if (filterQuery.Salary === "1lakh to 5lakh") {
                        matchSalary = job.salary >= 100000 && job.salary <= 500000;
                    }
                }

                return matchLocation && matchIndustry && matchSalary;
            });
        }

        setFilterJobs(filteredJobs);
    }, [allJobs, searchedQuery, filterQuery]);

    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar />
            <div className='max-w-7xl mx-auto mt-8 px-4'>
                <div className='flex flex-col md:flex-row gap-8'>
                    <div className='w-full md:w-1/4'>
                        <FilterCard />
                    </div>
                    {
                        filterJobs?.length <= 0 ? 
                        <div className='flex-1 flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100'>
                            <h2 className='text-3xl font-bold text-gray-300'>Job not found</h2>
                            <p className='text-gray-400 mt-2'>Try adjusting your search or filters.</p>
                        </div> : (
                            <div className='flex-1 h-[88vh] overflow-y-auto no-scrollbar pb-10'>
                                <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                                    {
                                        filterJobs.map((job) => (
                                            <motion.div
                                                initial={{ opacity: 0, x: 100 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -100 }}
                                                transition={{ duration: 0.3 }}
                                                key={job?._id}
                                            >
                                                <Job job={job} />
                                            </motion.div>
                                        ))
                                    }
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default Jobs
