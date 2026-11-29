import React, { useEffect, useState } from 'react'
import { FiBell, FiBriefcase, FiGrid, FiPlus } from 'react-icons/fi'
import { LuBuilding } from 'react-icons/lu'
import AdminCompanyLayout from '../AdminCompanyShared/AdminCompanyLayout'
import api from '../api/api'
import { getInitials } from '../helpers/ColorAndBadge'

const navGroups = [
    {
        label: 'Employer',
        links: [
            { title: 'Dashboard', to: '/employer', icon: FiGrid, end: true },
            { title: 'My jobs', to: '/employer/jobs', icon: FiBriefcase },
            { title: 'Post a job', to: '/employer/post-job', icon: FiPlus },
            { title: 'Company profile', to: '/employer/profile', icon: LuBuilding },
        ],
    },
    // {
    //     label: 'Account',
    //     links: [
    //         { title: 'Notifications', to: '/employer/notifications', icon: FiBell, },
    //     ],
    // },
]



const CompanyLayout = () => {
    const [profile, setProfile] = useState({
        initials: 'RS',
        name: '...',
        subtitle: '...',
    })
    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const res = await api.get("/api/companies/my");

                const profileData = res.data.data
                const tempProfileData = {
                    initials: getInitials(profileData.name),
                    name: profileData.name,
                    subtitle: profileData.user.email
                }
                setProfile(tempProfileData)

            } catch (err) {

            } finally {
            }
        };
        fetchCompany();
    }, []);
    return (
        <AdminCompanyLayout
            logoTo='/employer'
            navGroups={navGroups}
            profile={profile}
        />
    )
}

export default CompanyLayout
