import React, { useContext, useState } from 'react'
import { FaBookmark, FaRegBookmark } from 'react-icons/fa';
import { FiDollarSign } from 'react-icons/fi';
import { MdOutlineHistory, MdOutlineLocationOn } from 'react-icons/md';
import Badge from '../global/Badge';
import Tag from '../global/Tag';
import Button from '../global/Button';
import { badgeType, gradients } from './ColorAndBadge';
import { Link } from 'react-router-dom';
import api from '../api/api';
import { toast } from 'react-toastify';
import { AuthContext } from '../../context/AuthContext';

const PostedJobCard = ({
    title,
    company,
    companyInitials,
    location,
    salary,
    type,
    skills = [],
    postedAgo,
    bookmarked = false,
    onToggleBookmark,
    id
}) => {
    const { user } = useContext(AuthContext);

    const [Isbookmarked, setIsBookMarked] = useState(bookmarked)

    const handleBookmark = async () => {
        if (!user) {
            toast.error("Please login to bookmark jobs....");
            return

        }
        try {
            if (Isbookmarked) {
                await api.delete(`/api/bookmarks/jobs/${id}`);
                setIsBookMarked(false)
                toast.error("Bookmark removed successfully.");
            } else {
                await api.post(`/api/bookmarks/jobs/${id}`);
                setIsBookMarked(true)

                toast.success("Bookmarked successfully.");
            }
        } catch (err) {
            toast.warning("Cannot bookmark at the moment.");
        } finally {
            if (onToggleBookmark) {
                onToggleBookmark()
            }
        }
    }

    return (
        <div className=' py-4 px-5 flex flex-col gap-4 border-2 border-gray-300 bg-white cursor-pointer hover:scale-105 hover:shadow shrink transition-all duration-200 ease-out min-h-fit h-55 rounded-2xl'>
            <div className='flex gap-4 '>
                <div className={`h-13 w-13 rounded-xl flex items-center justify-center text-white font-bold text-lg bg-linear-to-b ${gradients[type]}`} >
                    {companyInitials}
                </div>
                <div className='flex flex-col '>
                    <h3 className='font-bold -mt-0.5 text-lg'>{title}</h3>
                    <span className=' text-sm  -mt-0.5 font-semibold text-gray-400'>{company}</span>
                </div>
                <button onClick={handleBookmark} className={`ml-auto self-start border font-bold ${Isbookmarked ? "border-blue-600  text-blue-700" : "border-gray-400 text-gray-600"} cursor-pointer p-2 rounded-xl`}>

                    {Isbookmarked ? (<FaBookmark size={22} />) : (<FaRegBookmark size={22} />)}

                </button>
            </div>
            {/* location */}
            <div className='text-gray-400 flex text-sm gap-4 items-center'>
                <div className='flex items-center gap-0.5'>
                    <span>
                        <MdOutlineLocationOn size={17} />
                    </span>
                    <span>
                        {location}
                    </span>
                </div>
                <div className='flex items-center gap-0.5'>
                    <span>
                        <FiDollarSign size={17} />
                    </span>
                    <span>
                        {salary}
                    </span>
                </div>
            </div>
            {/* tag */}
            <div className='flex  flex-wrap text-center items-center gap-x-2 gap-y-3 border-b-2 pb-4 border-gray-300'>
                <Badge type={badgeType[type]} text={type} />
                {
                    skills?.slice(0,2).map((skill) => {
                        if (skill == "Required skills listed in description.") return
                        return (
                            <Tag key={skill} tag={skill} />
                        )
                    })
                }
            </div>
            {/* Time */}
            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-1 text-gray-500 text-sm'>
                    <MdOutlineHistory size={18} />
                    <span>{postedAgo}</span>
                </div>
                <Link to={id ? `../browse/${id}` : ""}>
                    <div className='h-10  text-center'>
                        <Button type='button' text={"Apply now"} />
                    </div>
                </Link>
            </div>
        </div >
    )
}

export default PostedJobCard