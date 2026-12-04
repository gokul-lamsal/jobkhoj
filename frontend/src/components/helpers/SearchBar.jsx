import React, { useEffect, useRef, useState } from 'react'
import { CiLocationOn, CiSearch } from 'react-icons/ci'
import Button from '../global/Button'
import { FaChevronDown } from 'react-icons/fa';


export const SearchDropDown = ({ selectedType, setSelectedType, dropDownOptions, title }) => {
    const [isOpen, setIsOpen] = useState(false)



    return (
        <div className="relative w-full h-full">
            <button
                onClick={() => setIsOpen(prev => !prev)}
                type="button"
                className={`flex justify-between items-center py-2  w-full  h-full cursor-pointer  gap-2 rounded-lg ${selectedType ? "text-black" : "text-gray-400"}  px-4`}
            >
                {selectedType ?? title}
                <FaChevronDown
                    size={12}
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                        }`}
                />
            </button>

            <div
                className={`absolute left-0 z-10 mt-2 w-full  rounded-lg border border-gray-200 bg-white p-2 shadow-lg transition-all duration-300 ease-out ${isOpen
                    ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                    }`}
            >
                <ul className="space-y-1 text-sm font-medium text-gray-700">
                    {dropDownOptions.map((item) => (
                        <li key={item} >
                            <button
                                type='button'
                                onClick={() => {
                                    setSelectedType(item)

                                    setIsOpen(false)
                                }}
                                className="cursor-pointer  w-full rounded-md px-3 py-2 hover:bg-gray-100 hover:text-indigo-600"
                            >
                                {item}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const SearchBar = ({ onChange, filter = { search: "", location: "" } }) => {
    const [selectedType, setSelectedType] = useState(null)
    return (
        <div className="mx-auto flex w-full sm:w-fit  max-w-[50rem] items-center gap-3 rounded-xl border border-gray-200 bg-white p-2 shadow-lg shadow-indigo-100 sm:gap-4">
            <div className="flex w-[18rem] items-center gap-2 px-4">
                <CiSearch color="gray" size={20} className="shrink-0" />
                <input
                    type="text"
                    placeholder="Job title, skill or keyword"
                    name='search'
                    className="w-full min-w-0 py-2 outline-none text-sm text-gray-700 placeholder:text-gray-400"
                    value={filter.search}
                    onChange={onChange}
                />
            </div>

            {/* Location */}
            <div className="flex w-[13rem] min-w-0 items-center gap-2 border-l border-gray-200 pl-4 pr-2">
                <CiLocationOn color="gray" size={20} className="shrink-0" />
                <input
                    type="text"
                    placeholder="Location"
                    name='location'
                    value={filter.location}
                    onChange={onChange}
                    className="w-full min-w-0 py-2 outline-none text-sm text-gray-700 placeholder:text-gray-400"
                />
            </div>

            

            <div className="w-[7rem] ">
                <Button text={"Search"} />
            </div>
        </div>
    )
}

export default SearchBar
