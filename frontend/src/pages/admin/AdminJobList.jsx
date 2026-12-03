import React, { useEffect, useState } from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";
import Badge from "../../components/global/Badge";
import {
  badgeType,
  formattedDate,
  getInitials,
  gradients,
  statusBadge,
} from "../../components/helpers/ColorAndBadge";
import { Link } from "react-router-dom";
import { RiDeleteBinLine } from "react-icons/ri";
import Button from "../../components/global/Button";
import { FaRegEye } from "react-icons/fa";
import Pagination from "../../components/global/Pagination";
import api from "../../components/api/api";
import ErrorLoader from "../../components/helpers/ErrorLoader";
import Loader from "../../components/helpers/Loader";
import { toast } from "react-toastify";
import { modal } from "../../components/helpers/Modal";

const AdminJobList = () => {
  const [jobInfo, setJobInfo] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechCorp Pvt Ltd",
      initials: "TC",
      jobType: "Full time",
      location: "Lalitpur, Nepal",
      postedAt: "2 days ago",
      accentColor: "purple",
      salary: "NPR 50k-70k",
      deadline: "30 Nov 2026",
      status: "Active",
      applicants: "24 applicants",
    },
    {
      id: 2,
      title: "Full Stack Engineer",
      company: "InnoLabs",
      location: "Lalitpur, Nepal",
      initials: "IL",
      accentColor: "blue",
      jobType: "Internship",
      postedAt: "2 days ago",
      deadline: "05 Sep 2026",
      salary: "NPR 50k-70k",
      status: "Active",
      applicants: "12 applicants",
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "InnoLabs",
      location: "Kathmandu, Nepal",
      initials: "IL",
      accentColor: "blue",
      postedAt: "2 days ago",
      salary: "NPR 50k-70k",
      jobType: "Contract",
      deadline: "08 Oct 2026",
      status: "closed",
      applicants: "8 applicants",
    },
    {
      id: 4,
      title: "DevOps Intern",
      company: "Global Solutions",
      location: "Remote",
      initials: "GS",
      accentColor: "green",
      jobType: "Internship",
      postedAt: "2 days ago",
      salary: "NPR 50k-70k",
      deadline: "29 Sep 2026",
      status: "active",
      applicants: "17 applicants",
    },
    {
      id: 5,
      title: "Python Developer",
      company: "Global Solutions",
      initials: "GS",
      accentColor: "green",
      location: "Remote",
      jobType: "Full time",
      postedAt: "2 days ago",
      deadline: "30 Nov 2026",
      status: "closed",
      salary: "NPR 50k-70k",
      applicants: "3 applicants",
    },
  ]);
  const [jobList, setJobList] = useState(null)
  const [loading, setLoading] = useState(true)
  const fetchData = async () => {
    try {
      const getJobs = await api.get("/api/admin/jobs?limit=10")
      setJobList(getJobs.data.data);
      console.log(getJobs.data.data, "Admin jobs");

    } catch (err) {

    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  if (loading) return <Loader />;
  if (!jobList) return <ErrorLoader />;
  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/admin/jobs/${id}`)
      toast.success("Job deleted")
      fetchData()
    } catch (err) {
      toast.error("Something went wrong")
    }
  }
  const deleteJob = (id) => {
    modal.negative(
      "Delete this job?",
      "This permanently removes the job and all its data. This can't be undone.",
      () => handleDelete(id)
    )
  }
  return (
    <div>
      <div>
        <h1 className="font-bold text-2xl">Jobs</h1>
        <p className="text-sm text-gray-400">
          Remove jobs that breaks the rules. Deleting also removes their
          applicants.
        </p>
      </div>
      <div className="border  mt-4 flex gap-3 border-gray-300  py-4.5 px-5 bg-white rounded-t-2xl">
        <div className="flex justify-between items-center w-full">
          <div className="flex flex-col gap-2 w-[25rem] mt-4">
            <div className="flex  items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
              <p className="text-gray-600">
                <HiMagnifyingGlass />
              </p>

              <input
                type="text"
                name="search"
                id="search"
                className="outline-none w-full text-gray-600"
                placeholder="Search jobs or companies"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Table parts begins */}
      <div className="w-full  overflow-y-scroll hide-scrollbar lg:overflow-hidden  border border-t-0 border-gray-300 ">
        <table className="border w-full text-left">
          <thead className="border-b  border-gray-300">
            <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
              <th className=" py-4.5 px-5 font-semibold">JOBS</th>
              <th className=" py-4.5 px-5 font-semibold">TYPE</th>
              <th className=" py-4.5 px-5 font-semibold">LOCATION</th>
              <th className=" py-4.5 px-5 font-semibold">SALARY</th>
              <th className=" py-4.5 px-5 font-semibold">STATUS</th>
              <th className=" py-4.5 px-5 font-semibold">POSTED</th>
              <th className=" py-4.5 px-5 font-semibold"></th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {jobList.map(({ company, id, isActive, location, salary, type, title, createdAt }) => {
              return (
                <tr key={id}>
                  <td className=" py-4.5 px-5 font-semibold">
                    <div className="flex gap-3 items-center">
                      <div
                        className={`h-11 w-11 rounded-xl flex items-center justify-center text-white font-bold text-sm bg-linear-to-b ${gradients[type]}`}
                      >
                        {getInitials(company.name)}
                      </div>
                      <div className="flex flex-col ">
                        <h3 className="font-bold -mt-0.5 ">{title}</h3>
                        <span className=" text-[13px]  -mt-0.5 font-semibold text-gray-400">
                          {company.name}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Badge
                      type={badgeType[type]}
                      text={type}
                    />
                  </td>
                  <td className=" py-4.5 px-5  text-gray-500">
                    {location}
                  </td>
                  <td className=" py-4.5 px-5 ">{salary}</td>
                  <td className=" py-4.5 px-5 font-semibold">
                    {
                      <Badge
                        type={statusBadge[isActive ? "active" : "closed"]}
                        text={ (isActive ? "active" : "closed")}
                      />
                    }
                  </td>
                  <td className=" py-4.5 px-5 ">{formattedDate(createdAt)}</td>

                  <td className="flex justify-center items-center  gap-2 py-4.5 px-5 font-semibold">
                    <div className="h-10 w-14">
                      <Link to={`/browse/${id}`}>
                        <Button
                          type="button"
                          text={
                            <>
                              <FaRegEye />
                            </>
                          }
                          btnType="secondary"
                          className="text-gray-600"
                        />
                      </Link>
                    </div>
                    <button onClick={()=>deleteJob(id)} className="h-10 w-14 rounded-xl hover:cursor-pointer flex justify-center items-center bg-red-100">
                      <span className="text-red-600 hover:cursor-pointer">
                        <RiDeleteBinLine size={20} />
                      </span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="border justify-between   flex gap-3 border-gray-300  py-4.5 px-5 bg-white rounded-b-2xl">
        <div className="text-gray-400">Showing 1 to 5 of 536 jobs</div>
        <div>
          <Pagination totalPages={22} />
        </div>
      </div>
    </div>
  );
};

export default AdminJobList;
