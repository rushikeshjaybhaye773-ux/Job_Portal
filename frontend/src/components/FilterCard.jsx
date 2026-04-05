import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { setFilterQuery } from '../redux/jobSlice'
const filterData = [
    {
        filterType: "Location",
        array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"]
    },
    {
        filterType: "Industry",
        array: ["Frontend Developer", "Backend Developer", "Data Science", "FullStack Developer"]
    },
    {
        filterType: "Salary",
        array: ["0-40k", "42-1lakh", "1lakh to 5lakh"]
    },
]

const FilterCard = () => {
    const [selectedFilters, setSelectedFilters] = useState({
        Location: "",
        Industry: "",
        Salary: ""
    });
    const dispatch = useDispatch();
    
    const changeHandler = (filterType, value) => {
        setSelectedFilters((prev) => ({
            ...prev,
            [filterType]: value
        }));
    }
    
    useEffect(() => {
        dispatch(setFilterQuery(selectedFilters));
    }, [selectedFilters, dispatch]);

    return (
        <div className='w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-100'>
            <h1 className='font-bold text-xl mb-4'>Filter Jobs</h1>
            <button 
                onClick={() => setSelectedFilters({ Location: "", Industry: "", Salary: "" })}
                className='text-sm text-red-500 hover:text-red-700 mb-4'
            >
                Clear Filters
            </button>
            <hr className='mb-4 border-gray-100' />
            <div className='flex flex-col gap-6'>
                {
                    filterData.map((data, index) => (
                        <div key={index}>
                            <h1 className='font-semibold text-lg mb-3 text-gray-800'>{data.filterType}</h1>
                            <div className='flex flex-col gap-2'>
                                {
                                    data.array.map((item, idx) => {
                                        const itemId = `id${index}-${idx}`
                                        return (
                                            <div key={itemId} className='flex items-center space-x-3'>
                                                <input 
                                                    type="radio" 
                                                    id={itemId}
                                                    name={data.filterType}
                                                    value={item}
                                                    checked={selectedFilters[data.filterType] === item}
                                                    onChange={() => changeHandler(data.filterType, item)}
                                                    className='w-4 h-4 text-[#6A38C2] accent-[#6A38C2] cursor-pointer'
                                                />
                                                <label htmlFor={itemId} className='text-sm text-gray-600 cursor-pointer hover:text-gray-900 transition-colors'>{item}</label>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default FilterCard
