import React, { useEffect, useState } from "react";
import Badge from "../../components/global/Badge";
import { badgeType, formattedDate, getInitials, gradients, statusBadge } from "../../components/helpers/ColorAndBadge";
import Button from "../../components/global/Button";
import { Link, useParams } from "react-router-dom";
import { StatsCard } from "./SeekerDashBoard";
import Loader from "../../components/helpers/Loader";
import api from "../../components/api/api";

function SeekerApplication() {
  const { id } = useParams();
  const [jobInfos, setJobInfos] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentStatus, setCurrentStatus] = useState("All")


  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(`/api/applications/my?limit=100`);
        console.log(res.data.data);
        setJobInfos(res.data.data);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  if (loading) return <main className="flex justify-center items-center">
    <Loader />
  </main>

  const getStatus = (status) => {
    return jobInfos.filter(e => e.status === status).length
  }

  const stats = [
    { label: "Total", value: jobInfos?.length || 0, textColor: "text-gray-700" },
    { label: "Pending", value: getStatus("PENDING"), textColor: "text-amber-700" },
    { label: "Accepted", value: getStatus("ACCEPTED"), textColor: "text-emerald-700" },
    { label: "Rejected", value: getStatus("REJECTED"), textColor: "text-rose-700" },
  ];
  return (
    <main>
      <section className=" flex flex-col py-8">
        <div>
          <h1 className="font-bold text-2xl">My applications</h1>
          <p className="text-sm text-gray-400">
            Follow the status of every job you applied to.
          </p>
        </div>

        {/* status part */}

        <div className="grid grid-cols-4 mt-10  gap-5 ">
          {stats.map(({ label, value, textColor }) => (
            <StatsCard label={label} value={value} textColor={textColor} />
          ))}
        </div>

        {/* last part */}
        <div className="border  mt-4 flex gap-3 border-gray-300  py-4.5 px-5 bg-white rounded-t-2xl">
          {
            ["All", "Pending", "Accepted", "Rejected"].map((e) => {
              return (
                <button onClick={() => setCurrentStatus(e)} key={e} className={`px-5 text-[14px] font-semibold py-2 transition-all duration-200 ease-in-out cursor-pointer border  ${(e === currentStatus) ? "bg-primary  border-primary text-white" : "bg-white text-gray-600   border-gray-300"} rounded-full`}>
                  {e}
                </button>
              )
            })
          }



        </div>
        {/* Table */}
        <div className="w-full overflow-hidden rounded-b-2xl border border-t-0 border-gray-300 ">
          <table className="border w-full   text-left">
            <thead className="border-b  border-gray-300">
              <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
                <th className=" py-4.5 px-5 font-semibold">Job</th>
                <th className=" py-4.5 px-5 font-semibold">Type</th>
                <th className=" py-4.5 px-5 font-semibold">Location</th>
                <th className=" py-4.5 px-5 font-semibold">Applied on</th>
                <th className=" py-4.5 px-5 font-semibold">Status</th>
                <th className=" py-4.5 px-5" />
              </tr>
            </thead>
            <tbody className="bg-white">
              {
                jobInfos.map((job) => {

                  return (
                    <tr key={job.id}>
                      <td className=" py-4.5 px-5 font-semibold">
                        <div className='flex gap-3 '>
                          <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-white font-bold text-sm bg-linear-to-b ${gradients[job.job.type]}`} >
                            {getInitials(job.job.title)}
                          </div>
                          <div className='flex flex-col '>
                            <h3 className='font-bold -mt-0.5 '>{job.job.title}</h3>
                            <span className=' text-[13px]  -mt-0.5 font-semibold text-gray-400'>{job.job.company.name}</span>
                          </div>
                        </div>

                      </td>
                      <td className=" py-4.5 px-5 font-semibold">{<Badge type={badgeType[job.job.type]} text={job.job.type} />}</td>
                      <td className=" py-4.5 px-5  text-gray-500">{job.job.location}</td>
                      <td className=" py-4.5 px-5 ">{formattedDate(job.appliedAt)}</td>
                      <td className=" py-4.5 px-5 font-semibold">{<Badge type={statusBadge[job.status.toLowerCase()]} text={"● " + job.status} />}</td>
                      <td className=" py-4.5 px-5 font-semibold">
                        <Link to={`/seeker/browse/${job.jobId}`} >
                          <Button type="button" text={"View job"} btnType="secondary" classname="text-gray-600!" />
                        </Link>
                      </td>
                    </tr>
                  )
                })
              }


            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default SeekerApplication;
