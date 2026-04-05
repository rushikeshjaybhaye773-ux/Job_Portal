import React, { useState } from 'react'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
// setSearchedQuery action would be imported here

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const searchJobHandler = () => {
        // dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='text-center py-20 px-4'>
            <div className='flex flex-col gap-5 my-10'>
                <span className=' mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#F83002] font-semibold tracking-wide'>
                    No. 1 Job Hunt Website
                </span>
                <h1 className='text-5xl font-extrabold leading-tight'>
                    Search, Apply & <br /> Get Your <span className='text-[#6A38C2]'>Dream Jobs</span>
                </h1>
                <p className='text-gray-500 max-w-2xl mx-auto'>
                    Explore thousands of opportunities from top companies and startups. Your next big career move starts here with JobHunt.
                </p>
                <div className='flex w-full md:w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto mt-8 bg-white focus-within:ring-2 focus-within:ring-[#6A38C2] focus-within:border-transparent transition-all'>
                    <input
                        type="text"
                        placeholder='Find your dream jobs'
                        onChange={(e) => setQuery(e.target.value)}
                        className='outline-none border-none w-full py-3 h-12 text-gray-700'
                    />
                    <button 
                        onClick={searchJobHandler}
                        className='bg-[#6A38C2] h-12 px-6 rounded-r-full text-white hover:bg-[#5b30a6] transition-colors'
                    >
                        <Search className='h-5 w-5' />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default HeroSection
