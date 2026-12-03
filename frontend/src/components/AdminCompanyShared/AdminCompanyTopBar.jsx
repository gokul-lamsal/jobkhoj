import React from 'react'
import { FiMenu } from 'react-icons/fi'

const ProfileBlock = ({ initials, name, subtitle }) => {
    return (
        <div className='flex items-center gap-3'>
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-sky-500 to-indigo-600 text-sm font-bold text-white'>
                {initials}
            </div>
            <div className='hidden leading-tight sm:block'>
                <p className='text-sm font-semibold text-gray-900'>{name}</p>
                {subtitle && <p className='text-xs text-gray-400'>{subtitle}</p>}
            </div>
        </div>
    )
}

const AdminCompanyTopBar = ({ profile, onOpenSidebar }) => {
    return (
        <header className='sticky top-0 z-10 flex h-19 shrink-0 items-center justify-between gap-3 border-b-2 border-slate-200/70 bg-white px-4 sm:px-6 lg:px-8'>
            <div className='flex min-w-0 items-center gap-3'>
                <button
                    type='button'
                    onClick={onOpenSidebar}
                  
                    className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-300 text-gray-500 transition-colors duration-200 hover:bg-slate-50 hover:text-gray-900 cursor-pointer lg:hidden'
                >
                    <FiMenu size={18} />
                </button>

                <span className='truncate text-lg font-bold lg:hidden'>
                    <span>Job </span>
                    <span className='bg-linear-to-r from-indigo-600 via-purple-500 to-pink-500 bg-clip-text text-transparent'>
                        Portal.
                    </span>
                </span>
            </div>

            {profile && (
                <div className='flex shrink-0 items-center gap-5'>
                    <ProfileBlock {...profile} />
                </div>
            )}
        </header>
    )
}

export default AdminCompanyTopBar
