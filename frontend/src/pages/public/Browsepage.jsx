import React, { useEffect, useState } from 'react'
import SearchBar from '../../components/helpers/SearchBar'
import { VscSettingsCompact } from 'react-icons/vsc'
import { FiMapPin } from 'react-icons/fi'
import { TbCurrencyRupeeNepalese } from 'react-icons/tb'
import { ImCross } from 'react-icons/im'

import PostedJobCard from '../../components/helpers/PostedJobCard'
import Loader from '../../components/helpers/Loader'
import api from '../../components/api/api'
import { formattedDate, getInitials } from '../../components/helpers/ColorAndBadge'
import { useSearchParams } from 'react-router-dom'
const Browsepage = () => {
  const [searchParams] = useSearchParams();
  const [postedJobs, setPostedJobs] = useState(null)
  const [bookmarks, setBookmarks] = useState([])
  const [showFilter, setshowFilter] = useState(false)

  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState({
    type: searchParams.get("type") ?? "",
    location: searchParams.get("location") ?? "",
    salary: searchParams.get("salary") ?? "",
    search: searchParams.get("search") ?? "",
  });
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const [{ data: jobData }, { data: bData }] = await Promise.all([
          api.get("http://localhost:5000/api/jobs?page=1&limit=100", { params: filter }),
          api.get("/api/bookmarks")
        ])

        setPostedJobs(jobData.data)
        setBookmarks(bData.data.map(e => e.jobId))
      } catch (err) {
        console.log("Err at browse page", err);
        setPostedJobs([])


      } finally {
        setIsLoading(false)

      }


    }
    fetchJobs()
  }, [])
  useEffect(() => {
    handleFetch()

  }, [filter])

  const filterChange = (e) => {
    setFilter(prev => ({ ...prev, [e.target.name]: e.target.value }))

  }

  const handleFetch = async (e) => {
    const createParams =
      Object.fromEntries(
        Object.entries(filter).filter(([key, value]) => value !== "")
      )
    if (createParams.salary) {
      if (!(createParams.salary.includes("k"))) {

        createParams.salary = Number(createParams.salary) / 1000 + "k"
      }
    }
    try {

      console.log(createParams);
      const { data: fetchSearchData } = await api.get(`http://localhost:5000/api/jobs?page=1&limit=100`, { params: createParams })
      setPostedJobs(fetchSearchData.data)


    } catch (err) {
      setPostedJobs([])
    }




  }
  return (
    <main>
      {/* search bar */}
      <section className='bg-white mb-5 py-4 h-30 border-b-2 flex items-center justify-center gap-3 border-slate-200/70   text-center'>
        <form onSubmit={handleFetch} className="w-full">
          <SearchBar onChange={filterChange} filter={filter} setFilter={setFilter} />
        </form>
      </section>
      {/* Result section */}
      <section className='flex flex-col md:flex-row gap-8 my-5 mb-15 '>
        {/* Show filter  */}
        <div className=" md:w-[20rem] block md:hidden    rounded-2xl border border-slate-300/90 bg-white px-6 py-2 shadow-sm">
          <div className="flex  items-center justify-between ">
            <div className="flex items-center gap-3">
              <VscSettingsCompact className="text-lg text-blue-700" />
              <div className="leading-tight">
                <h2 className="text-base font-semibold text-gray-900">Filters</h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setshowFilter((prev) => !prev)}
              className="rounded-full  px-3 py-1 text-sm font-medium text-blue-700
               transition-colors duration-150 cursor-pointer
               hover:bg-blue-50 hover:text-blue-800
              "
            >
              {showFilter?"Hide filter":"Show filter"}
            </button>
          </div>
        </div>

        {/* filter section */}
        <div className={`h-fit md:w-[20rem] ${showFilter ? "" : "hidden"} md:block   rounded-2xl border border-slate-300/90 bg-white px-6 py-4 shadow-sm`}>
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700 ring-1 ring-blue-100">
                <VscSettingsCompact className="text-lg" />
              </div>
              <div className="leading-tight">
                <h2 className="text-base font-semibold text-gray-900">Filters</h2>
                <p className="text-xs text-gray-500">Refine your results</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFilter({
                type: "",
                location: "",
                salary: "",
                search: "",
              })}
              className="rounded-full px-3 py-1 text-sm font-medium text-blue-700
               transition-colors duration-150 cursor-pointer
               hover:bg-blue-50 hover:text-blue-800
               
               active:scale-95"
            >
              Clear all
            </button>
          </div>
          {/* JOb Type filter */}
          <div className='mt-4 border-b pb-5 border-gray-200'>
            <h2
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500"
            >
              Job type
            </h2>
            <ul className='mt-3 flex flex-col gap-2 ml-2'>
              {
                ["INTERNSHIP", "FULL_TIME", "PART_TIME", "CONTRACT"].map((job) => {
                  return (
                    <li className='flex  items-center gap-2 text-[15px] font-semibold text-gray-600' key={job}>
                      <input
                        type="checkbox"
                        className="appearance-none w-4 h-4 cursor-pointer rounded border border-gray-300 
  checked:bg-primary checked:border-primary 
  checked:after:content-['✓'] checked:after:text-white 
  checked:after:flex checked:after:items-center checked:after:justify-center
  checked:after:text-xs"
                        name={job}
                        id={job}
                        checked={filter.type === job}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilter(prev => ({ ...prev, type: job }))
                          }
                        }}
                      />
                      <label htmlFor={job} className='capitalize'>{job.replace("_", " ")}</label>
                    </li>
                  )
                })
              }


            </ul>
          </div>
          {/* extra filters */}
          <div className="mt-4 flex flex-col gap-5">
            {/* Location */}
            <div>
              <h2
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500"
              >
                Location
              </h2>
              <div className="relative">
                <FiMapPin className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  onChange={filterChange}
                  value={filter.location}

                  type="text"
                  name="location"
                  placeholder="e.g. Kathmandu"
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900
                   placeholder:text-gray-400 shadow-sm transition
                   hover:border-gray-400
                   focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Salary */}
            <div>
              <h2
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500"
              >
                Salary
              </h2>
              <div className="relative">
                <TbCurrencyRupeeNepalese className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={filter.salary}
                  onChange={filterChange}
                  type="text"
                  inputMode="numeric"
                  name="salary"
                  placeholder="e.g. 50,000"
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900
                   placeholder:text-gray-400 shadow-sm transition
                   hover:border-gray-400
                   focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>
          </div>
        </div>
        {/* Result */}
        <div className='grow px-2 py-1'>
          {
            !isLoading && <div>
              <h2 className='font-bold text-xl'>{postedJobs?.length || 0}  jobs found</h2>
              <span className='text-gray-500  text-[16px]'>Only active jobs from approved companies are shown.</span>
            </div>
          }
          <div className='my-5 flex gap-2 items-center'>
            {
              Object.keys(filter).map((e) => {
                if (filter[e].length === 0) return null
                return (
                  <div key={e} className='badge badge-search '>
                    {e}:<span className=' capitalize'>{filter[e].replace("_", " ").slice(0, 30)}{filter[e].length > 30 && "..."}</span>
                    <button className='hover:scale-125 transition-all duration-200 cursor-pointer mb-1' onClick={() => {
                      setFilter(prev => ({ ...prev, [e]: "" }))
                    }}>
                      <ImCross size={12} />
                    </button>
                  </div>
                )

              })
            }
          </div>

          {isLoading ? (
            <div className="flex items-center min-h-full">
              <Loader msg="Searching..." />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {postedJobs?.map((job) => {
                const isBookmark = bookmarks.includes(job.id);

                return (
                  <PostedJobCard
                    key={job?.id}
                    id={job?.id}
                    title={job?.title ?? ""}
                    company={job?.company?.name ?? ""}
                    companyInitials={getInitials(job?.company?.name ?? "")}
                    location={job?.location ?? ""}
                    salary={job?.salary ?? ""}
                    type={job?.type ?? ""}
                    skills={job?.skills?.split(", ") ?? []}
                    postedAgo={job?.createdAt ? formattedDate(job.createdAt) : ""}
                    onToggleBookmark={() => handleBookmark(job?.id)}
                    bookmarked={isBookmark}
                  />
                );
              })}
            </div>
          )}
        </div>

      </section>
    </main>
  )
}

export default Browsepage