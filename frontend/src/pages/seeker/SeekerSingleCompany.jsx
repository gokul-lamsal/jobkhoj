import React, { useEffect, useState } from "react";
import Badge from "../../components/global/Badge";
import { MdOutlineLocationOn } from "react-icons/md";
import Button from "../../components/global/Button";
import { VscLinkExternal } from "react-icons/vsc";
import { FiBriefcase } from "react-icons/fi";
import { LuClock } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa6";
import { Link, useParams } from "react-router-dom";
import {
  badgeType,
  formattedDate,
  getInitials,
} from "../../components/helpers/ColorAndBadge";
import Loader from "../../components/helpers/Loader";
import api from "../../components/api/api";
import { onlyUrl } from "../../components/helpers/CompanyCard";
import ErrorLoader from "../../components/helpers/ErrorLoader";

const SeekerSingleCompany = () => {
  const { id } = useParams();
  const [companies, setCompanies] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchData = async () => {
    try {
      const res = await api.get(`/api/companies/${id}`);
      console.log(res.data.data);
      const status = res.data.data.status;

      setCompanies(res.data.data);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const iconMap = {
    FULL_TIME: { bg: "bg-green-100", color: "text-green-600" },
    INTERNSHIP: { bg: "bg-red-100", color: "text-red-600" },
    PART_TIME: { bg: "bg-indigo-100", color: "text-indigo-600" },
    CONTRACT: { bg: "bg-indigo-100", color: "text-indigo-600" },
  };
  // const hiringTypes = Object.entries(
  //   companies.jobs.reduce((acc, position) => {
  //     acc[position.type] = (acc[position.type] ?? 0) + 1;
  //     return acc;
  //   }, {}),
  // );
  if (loading)
    return (
      <main className="flex justify-center items-center">
        <Loader />
      </main>
    );

  return (
    <main>
      <section className="mt-5">
        <div className="h-[18rem] overflow-hidden bg-white border border-gray-300 rounded-2xl shadow-sm grid grid-rows-2  pb-20 lg:pb-2">
          <div className="bg-linear-to-b  from-purple-700 to-purple-900"></div>

          <div className="relative  px-10">
            <div className="absolute  top-[-20px] ">
              <div className="font-bold text-2xl  w-14 h-14 shadow-2xl shadow-gray-400 rounded-xl text-white flex justify-center items-center bg-purple-700 ring-gray-200 ring-2 ring-offset-3">
                {getInitials(companies.name)}
              </div>
            </div>
            <div className="mt-10 lg:ml-20 lg:mt-4  flex flex-col gap-1 md:flex-row  justify-between mt-3   ">
              <div className="flex flex-col    ">
                <div className="flex gap-4 items-end">
                  <h2 className="text-2xl font-bold">{companies.name}</h2>
                  {companies.status && (

                    <div className="h-[3rem] flex items-end">
                      <Badge
                        type={companies.status}
                        text={
                          <>
                            <span className="mr-0.75 text-[14px]">{companies.status}</span>
                          </>
                        }
                      />
                    </div>
                  )}
                </div>
                <div className=" mt-1 text-[15px] flex ">
                  <div className="flex items-center  gap-0.5 text-gray-400  ">
                    <span>
                      <MdOutlineLocationOn size={17} />
                    </span>
                    <span>{companies.location}</span>
                  </div>
                </div>
              </div>
              <div className="w-40 h-10">
                <Button
                  type="button"
                  btnType="secondary"
                  text={
                    <>
                      Visit website
                      <VscLinkExternal className="ml-3" />
                    </>
                  }
                />
              </div>
            </div>
            <div className="bg-gray-200/80 h-[1px] mt-3 w-full"></div>
          </div>
        </div>
      </section>
      <section className="py-5 flex flex-col gap-4 items-stretch lg:flex-row  ">
        <div className="grow p-4  bg-white border border-gray-300 rounded-2xl shadow-sm">
          <div>
            <div className="flex justify-between  border-b-2 border-gray-300/90 pb-6 ">
              <h2 className="text-xl font-semibold">Open positions</h2>
              <Badge type="info" text={companies.jobs.length + " active"} />
            </div>
            <div className="mt-3 ">
              <div className="flex justify-center items-center pt-2 ">
                {companies.status === "REJECTED" && (
                  <ErrorLoader
                    message="this company has been rejected for the moment."
                    removebtn={true}
                  />
                )}
                {companies.status === "PENDING" && (
                  <ErrorLoader
                    message="Company is waiting for approval. Information will be shown after the approval."
                    removebtn={true}
                  />
                )}
              </div>
              {companies.jobs.map((c) => {
                const { bg, color } = iconMap[c.type];
                console.log(c.type);

                return (
                  <div
                    key={c.id}
                    className={`flex flex-col md:flex-row md:justify-between border-b border-gray-100 gap-4 px-5 py-4 transition-colors hover:bg-slate-50/70 `}
                  >
                    <div className="flex gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${bg}`}
                      >
                        <FiBriefcase className={`w-5 h-5 ${color}`} />
                      </div>
                      <div className="flex-1 min-w-0 ">
                        <p className="text-sm font-semibold text-gray-900">
                          {c.title}
                        </p>
                        <div className="text-sm flex flex-col lg:flex-row gap-1 text-gray-500 ">
                          <span className="text-xs flex gap-1 items-center text-gray-500 ">
                            <MdOutlineLocationOn size={17} /> {c.location}
                          </span>
                          <span className="text-xs pl-0.5 flex gap-1 items-center text-gray-500 ">
                            {" "}
                            <LuClock size={14} />
                            {formattedDate(c.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <div className="ml-auto flex flex-col gap-2 shrink-0 items-center md:gap-4 md:flex-row ">
                        <Badge
                          type={badgeType[c.type.toLowerCase()] ?? "info"}
                          text={c.type}
                        />
                      </div>
                      <div className="h-10 w-full  md:w-[8rem]">
                        <Link to={`../browse/${c.id}`}>
                          <Button
                            type="button"
                            btnType="secondary"
                            text={
                              <>
                                View job
                                <FaArrowRight className="ml-2" size={12} />
                              </>
                            }
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex   flex-col gap-4 lg:w-[25rem]  shrink-0">
          <div className="shrink-0 overflow-hidden rounded-2xl border border-gray-300 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">About us</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              {companies.description}
            </p>
          </div>
          <div className="flex-1 min-h-fit rounded-2xl border border-gray-300 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold">Details</h3>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                  Location
                </p>
                <p className="truncate text-sm font-semibold text-gray-700">
                  {companies.location}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                  Website
                </p>
                <a
                  href={`https://${companies.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block truncate text-sm font-semibold text-primary hover:underline"
                >
                  {onlyUrl(companies.website)}
                </a>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                  Open positions
                </p>
                <p className="text-sm font-semibold text-gray-700">
                  {companies.jobs.length}
                </p>
              </div>
              {/* <div className="col-span-2 min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                  Hiring
                </p>
                <p className="mt-1 text-sm font-semibold text-gray-700">
                  {companies.jobs
                    .map(([type, count]) => `${type} (${count})`)
                    .join(" · ")}
                </p>
              </div> */}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SeekerSingleCompany;
