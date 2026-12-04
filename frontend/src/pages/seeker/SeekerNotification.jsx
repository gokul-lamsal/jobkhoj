import React, { useEffect, useState } from 'react'
import Button from '../../components/global/Button'
import { FiCheckCircle, FiXCircle, FiBriefcase, FiShield, FiBell } from "react-icons/fi";
import { formattedDate } from '../../components/helpers/ColorAndBadge';
import Loader from '../../components/helpers/Loader';
import ErrorLoader from "../../components/helpers/ErrorLoader";
import api from '../../components/api/api';
import { IoNotificationsOffSharp } from "react-icons/io5";
import { useOutletContext } from "react-router-dom";


const SeekerNotification = () => {
    const { setHasUnread } = useOutletContext();
    const [notifications,setNotifications] = useState(null);
    const [isLoading,setIsLoading]= useState(true);
    const [isErr,setIsErr] = useState(false);
    const fetchData = async() =>{
        try{
          const res = await api.get("/api/notifications");
          setNotifications(res.data.data);
        }
        catch(err){
         setIsErr(true);
        }
        finally{
          setIsLoading(false);
        }
    }

    useEffect(()=>{
        fetchData();
    },[])

    const markRead = async () =>{
        try{
            await api.patch("/api/notifications/read-all");
            setHasUnread(false);
             await fetchData();
        }
        catch(err){
            console.log(err);
        }
    }

    if(isLoading){
        return(
            <main className="flex justify-center items-center" >

                <Loader />
            </main>
        )
    }
    
    if(isErr){
        return(
            <main className="flex justify-center items-center">
                <ErrorLoader />
            </main>
        )
    }
    
    const iconMap = {
        accepted: { Icon: FiCheckCircle, bg: "bg-emerald-100", color: "text-emerald-600" },
        rejected: { Icon: FiXCircle, bg: "bg-rose-100", color: "text-rose-600" },
        job: { Icon: FiBriefcase, bg: "bg-indigo-100", color: "text-indigo-600" },
        welcome: { Icon: FiShield, bg: "bg-gray-100", color: "text-gray-600" },
        default: { Icon: FiBell, bg: "bg-slate-100", color: "text-slate-600" },
    };

    const getKey = (n) => {
        if (n.type === "APPLICATION_STATUS_UPDATE") {
            if (n.message.toLowerCase().includes("accepted")) return "accepted";
            if (n.message.toLowerCase().includes("rejected")) return "rejected";
        }

        if (n.type === "NEW_JOB") return "job";
        if (n.type === "SYSTEM") return "welcome";

        return "default";
    };
    return (
        <main>
            <section className=" flex flex-col pt-8">
                <div className='flex justify-between'>
                    <div className='w-40 md:w-100'>
                        <h1 className="font-bold text-2xl">Notification</h1>
                        <p className="text-sm text-gray-400">
                            Update about your application and new jobs.
                        </p>
                    </div>
                    <div className='h-10'>
                        {
                            !notifications.length == 0 &&
                        <Button type='button' onClick={markRead} text={<> <span className='mr-2'>✓ </span> Mark all as read </>} btnType='secondary' classname={"text-gray-900!"} />
                        }
                    </div>
                </div>
                <div className='mt-5 flex gap-3'>
                    {
                        !notifications.length == 0 && 

                    <button className=" px-8 py-2 cursor-pointer border h-10 border-primary text-white  bg-primary rounded-3xl">
                        All
                    </button>
                    }
                    
                </div>

            </section>
            
            <section className="mt-5 pb-8">
                {
                        notifications.length == 0 ?
                        <div className="flex  items-center justify-center  h-[12rem]">
                            <div className="flex flex-col gap-1">
                                <div className="flex justify-center">

                                <IoNotificationsOffSharp size={30} className="text-gray-500" />
                                </div>
                              
                              <p className="text-gray-500">

                            No new notifications for the moment.
                              </p>
                            </div>
                        </div>:<div className="bg-white border max-w-240  border-gray-300 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-center "
                >
                 
                    {notifications.map((n, i) => {
                        const { Icon, bg, color } = iconMap[getKey(n)];

                        return (
                            <div
                                key={i}
                                className={`flex items-center border-b border-gray-100 gap-4 px-5 py-4 ${n.isRead ? "bg-white" : "bg-indigo-50"
                                    } `}
                            >
                                <div
                                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${bg}`}
                                >
                                    <Icon className={`w-5 h-5 ${color}`} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-900">{n.title}</p>
                                    <p className="text-sm text-gray-500 ">{n.message}</p>
                                </div>

                                <span className="text-xs text-gray-500 whitespace-nowrap">{formattedDate(n.createdAt)}</span>

                                {n.unread && <span className="w-2 h-2 rounded-full bg-indigo-600" />}

                            </div>

                        );
                    })}

                </div>
                    }
                   
                
            </section>
        </main>
    )
}

export default SeekerNotification