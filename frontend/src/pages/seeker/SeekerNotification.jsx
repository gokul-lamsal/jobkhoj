import React from 'react'
import Button from '../../components/global/Button'
import { FiCheckCircle, FiXCircle, FiBriefcase, FiShield, FiBell } from "react-icons/fi";
import { formattedDate } from '../../components/helpers/ColorAndBadge';

const SeekerNotification = () => {
    const notifications = [
        {
            "id": 9,
            "userId": 7,
            "title": "Application Status Updated",
            "message": "Your application for Frontend Developer has been accepted",
            "type": "APPLICATION_STATUS_UPDATE",
            "isRead": false,
            "createdAt": "2026-11-29T04:12:21.390Z"
        },
        {
            "id": 5,
            "userId": 7,
            "title": "Application Status Updated",
            "message": "Your application for MY my  has been accepted",
            "type": "APPLICATION_STATUS_UPDATE",
            "isRead": false,
            "createdAt": "2026-11-28T09:38:54.760Z"
        },
        {
            "id": 3,
            "userId": 7,
            "title": "Application Status Updated",
            "message": "Your application for Backend Intern has been rejected",
            "type": "APPLICATION_STATUS_UPDATE",
            "isRead": false,
            "createdAt": "2026-11-28T09:38:41.793Z"
        },
        {
            "id": 2,
            "userId": 7,
            "title": "Application Status Updated",
            "message": "Your application for Frontend Developer has been rejected",
            "type": "APPLICATION_STATUS_UPDATE",
            "isRead": false,
            "createdAt": "2026-11-28T09:20:21.520Z"
        },
        {
            "id": 1,
            "userId": 7,
            "title": "Application Status Updated",
            "message": "Your application for Frontend Developer has been accepted",
            "type": "APPLICATION_STATUS_UPDATE",
            "isRead": false,
            "createdAt": "2026-11-28T09:20:06.229Z"
        }
    ]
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
                    <div>
                        <h1 className="font-bold text-2xl">Notification</h1>
                        <p className="text-sm text-gray-400">
                            Update about your application and new jobs.
                        </p>
                    </div>
                    <div className='h-10'>
                        <Button type='button' text={<> <span className='mr-2'>✓ </span> Mark all as read </>} btnType='secondary' classname={"text-gray-900!"} />
                    </div>
                </div>
                <div className='mt-5 flex gap-3'>
                    <button className=" px-8 py-2 cursor-pointer border h-10 border-primary text-white  bg-primary rounded-3xl">
                        All
                    </button>
                    <button className='px-6 py-2 cursor-pointer border h-10  border-gray-300 text-gray-700 rounded-3xl'>
                        Unread
                    </button>
                </div>

            </section>
            <section className="mt-5 pb-8">
                <div className="bg-white border w-240  border-gray-300 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-center "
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
                                    <p className="text-sm text-gray-500 truncate">{n.message}</p>
                                </div>

                                <span className="text-xs text-gray-500 whitespace-nowrap">{formattedDate(n.createdAt)}</span>

                                {n.unread && <span className="w-2 h-2 rounded-full bg-indigo-600" />}

                            </div>

                        );
                    })}

                </div>
            </section>
        </main>
    )
}

export default SeekerNotification