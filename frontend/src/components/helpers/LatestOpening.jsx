import React from 'react'
import PostedJobCard from './PostedJobCard'
import { formattedDate, getInitials } from './ColorAndBadge'
const postedJobs = [
  {
    "id": 17,
    "companyId": 1,
    "title": "Test job",
    "description": "this is  desc",
    "location": "locc",
    "type": "INTERNSHIP",
    "salary": "NPR 20k - 40k",
    "skills": "HTML, CSS",
    "deadline": "2026-12-02T00:00:00.000Z",
    "isActive": true,
    "createdAt": "2026-11-30T06:08:55.793Z",
    "updatedAt": "2026-11-30T06:08:55.793Z",
    "company": {
      "id": 1,
      "name": "TechCorp Pvt Ltd",
      "logo": null,
      "location": "Lalitpur, Nepal"
    },
    "_count": {
      "applications": 2
    }
  },
  {
    "id": 11,
    "companyId": 2,
    "title": "ghar",
    "description": "dsf",
    "location": "mkjhbgvfc",
    "type": "FULL_TIME",
    "salary": "NPR 0k - 20k",
    "skills": "CSS, JavaScript, Tailwind",
    "deadline": "2026-11-27T07:50:04.552Z",
    "isActive": true,
    "createdAt": "2026-11-27T07:53:09.414Z",
    "updatedAt": "2026-11-27T07:53:09.414Z",
    "company": {
      "id": 2,
      "name": "InnoLabs",
      "logo": null,
      "location": "Kathmandu, Nepal"
    },
    "_count": {
      "applications": 0
    }
  },
  {
    "id": 10,
    "companyId": 2,
    "title": "gauko chor",
    "description": "Chordeixu sabko paisa",
    "location": "itahari",
    "type": "INTERNSHIP",
    "salary": "NPR 0k - 20k",
    "skills": "CSS, JavaScript, Tailwind",
    "deadline": "2026-11-30T00:00:00.000Z",
    "isActive": true,
    "createdAt": "2026-11-27T07:49:21.118Z",
    "updatedAt": "2026-11-27T07:49:21.118Z",
    "company": {
      "id": 2,
      "name": "InnoLabs",
      "logo": null,
      "location": "Kathmandu, Nepal"
    },
    "_count": {
      "applications": 0
    }
  },
  {
    "id": 9,
    "companyId": 2,
    "title": "Ghar ko nokar",
    "description": "We want a ghar ko nokar plz",
    "location": "Belbari",
    "type": "INTERNSHIP",
    "salary": "NPR 0.01k - 0.03k",
    "skills": "CSS, JavaScript, Tailwind",
    "deadline": "2026-11-30T00:00:00.000Z",
    "isActive": true,
    "createdAt": "2026-11-27T06:00:02.047Z",
    "updatedAt": "2026-11-27T06:00:02.047Z",
    "company": {
      "id": 2,
      "name": "InnoLabs",
      "logo": null,
      "location": "Kathmandu, Nepal"
    },
    "_count": {
      "applications": 0
    }
  },
  {
    "id": 7,
    "companyId": 1,
    "title": "QA Engineer",
    "description": "Exciting opportunity for a QA Engineer. Join our team and build amazing products.",
    "location": "Remote / Office",
    "type": "PART_TIME",
    "salary": "NPR 30k",
    "skills": "Required skills listed in description.",
    "deadline": "2026-12-23T02:43:24.714Z",
    "isActive": true,
    "createdAt": "2026-11-23T02:43:24.715Z",
    "updatedAt": "2026-11-29T05:40:03.673Z",
    "company": {
      "id": 1,
      "name": "TechCorp Pvt Ltd",
      "logo": null,
      "location": "Lalitpur, Nepal"
    },
    "_count": {
      "applications": 3
    }
  },
  {
    "id": 4,
    "companyId": 2,
    "title": "UI/UX Designer",
    "description": "Exciting opportunity for a UI/UX Designer. Join our team and build amazing products.",
    "location": "Remote / Office",
    "type": "CONTRACT",
    "salary": "NPR 40k",
    "skills": "Required skills listed in description.",
    "deadline": "2026-12-23T02:43:24.699Z",
    "isActive": true,
    "createdAt": "2026-11-23T02:43:24.700Z",
    "updatedAt": "2026-11-23T02:43:24.700Z",
    "company": {
      "id": 2,
      "name": "InnoLabs",
      "logo": null,
      "location": "Kathmandu, Nepal"
    },
    "_count": {
      "applications": 0
    }
  }
]

const LatestOpening = () => {
  return (
    <section className="flex flex-col gap-4   pt-8 mb-8">
      <div >
        <h2 className="text-xl font-bold">Latest openings</h2>
        <p className="text-gray-400 text-sm">Fresh roles from approved companies.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-5">
        {
          postedJobs.map((job) => {
            return (
              <PostedJobCard key={job.id} id={job.id} title={job.title} location={job.location} salary={job.salary} postedAgo={formattedDate(job.createdAt)}  skills={job.skills?.split(", ")} company={job.company.name} type={job.type}  companyInitials={getInitials(job.company.name || "UnNamed")}/>
            )
          })
        }
      </div>
    </section>
  )
}

export default LatestOpening