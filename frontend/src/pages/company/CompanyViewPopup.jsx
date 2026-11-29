import React, { useRef } from 'react'
import ApplicantsCard from '../../components/helpers/ApplicantsCard'
import { formattedDate, getInitials } from '../../components/helpers/ColorAndBadge'

const CompanyViewPopup = ({ setopenPopup,data }) => {
    console.log(data);
    
    const handleClose = (e) => {
        if (e.target === e.currentTarget) {
            setopenPopup(false)
        }

    }
    return (
        <div onClick={handleClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-800/20 p-4">

            <div >
                <ApplicantsCard
                    key={8}
                    name={data.fullName}
                    initials={getInitials(data.fullName)}
                    email={data.email}
                    phone={data.phone}
                    skills={data.skills.split(",")}
                    id={data.id}
                    coverletter={data.message}
                    appliedDate={formattedDate(data.appliedAt)}
                    status={data.status}
                    resumeUrl={data.resumeUrl}
                    onAccept={() => acceptApplicant(8)}
                    onReject={() => rejectApplicant(8)}
                />
            </div>
        </div>
    )
}

export default CompanyViewPopup