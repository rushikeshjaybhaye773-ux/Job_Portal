import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '../redux/jobSlice';

const category = [
    "Frontend Developer",
    "Backend Developer",
    "Data Science",
    "Graphic Designer",
    "FullStack Developer"
]

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='w-full max-w-xl mx-auto my-20'>
            <div className='flex gap-4 overflow-x-auto pb-4 no-scrollbar items-center justify-center'>
                {
                    category.map((cat, index) => (
                        <button
                            key={index}
                            onClick={() => searchJobHandler(cat)}
                            className='px-6 py-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors whitespace-nowrap font-medium text-gray-600 shadow-sm'
                        >
                            {cat}
                        </button>
                    ))
                }
            </div>
        </div>
    )
}

export default CategoryCarousel
