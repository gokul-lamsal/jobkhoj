import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/global/Button";
import { FiCheck, FiPlus, FiX } from "react-icons/fi";
import Badge from "../../components/global/Badge";
import {
  formattedDate,
  getInitials,
  gradients,
  statusBadge,
} from "../../components/helpers/ColorAndBadge";
import api from "../../components/api/api";
import Loader from "../../components/helpers/Loader";
import { modal } from "../../components/helpers/Modal";
import { toast } from "react-toastify";
import CompanyViewPopup from "./CompanyViewPopup";
import ErrorLoader from "../../components/helpers/ErrorLoader";

const barGraphColor = {
  pending: "#f59e0b",
  accepted: "#059669",
  rejected: "#f43f5e",
};

const getPercent = (statusObj, s) => {
  const total =
    (statusObj.pending || 0) +
    (statusObj.rejected || 0) +
    (statusObj.accepted || 0);
  return total ? Math.round((statusObj[s] / total) * 100) : 0;
};

const BarGraph = ({ status, totalApplicants }) => {
  const acceptedEnd = getPercent(status, "accepted");
  const rejectedEnd = acceptedEnd + getPercent(status, "rejected");
  return (
    <div className=" w-full flex justify-center lg:block">
      <div
        className="w-60 h-60  rounded-full relative rotate-[0.1deg]"
        style={{
          background: `conic-gradient(
            ${barGraphColor.accepted} 0% ${acceptedEnd}%,
            ${barGraphColor.rejected} ${acceptedEnd}% ${rejectedEnd}%,
            ${barGraphColor.pending} ${rejectedEnd}% 100%
          )`,
        }}
      >
        <div className="absolute inset-5 bg-white rounded-full flex flex-col items-center justify-center">
          <p className="text-2xl font-semibold">{totalApplicants}</p>
          <p className="text-gray-400">total</p>
        </div>
      </div>
    </div>
  );
};

const RecentApplication = ({ applicationList, fetchData }) => {
  const [openPopup, setopenPopup] = useState(false);
  const [popupId, setPopupId] = useState(null);

  const popupData = applicationList?.find((a) => a.id === popupId) ?? null;

  const handleDecision = async (id, status) => {
    try {
      await api.put(`/api/applications/${id}/status`, { status });
      toast.success(
        status === "ACCEPTED" ? "Applicant accepted" : "Applicant rejected",
      );
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const acceptApplicant = (id) => {
    modal.positive(
      "Accept Applicant?",
      "This applicant will be accepted for the job. They will see their application status as Accepted.",
      () => handleDecision(id, "ACCEPTED"),
    );
  };

  const rejectApplicant = (id) => {
    modal.negative(
      "Reject Applicant?",
      "This applicant will be rejected for the job. They will see their application status as Rejected.",
      () => handleDecision(id, "REJECTED"),
    );
  };

  const handleListOpen = (list) => {
    setopenPopup(true);
    setPopupId(list.id);
  };

  const isEmpty = !applicationList || applicationList.length === 0;

  return (
    <div className="flex my-8 flex-col gap-4 rounded-2xl border border-gray-300 bg-white p-4 sm:px-5 sm:py-4">
      <div className="flex flex-col gap-3 border-b border-gray-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Recent applications</h2>
          <p className="text-sm text-gray-400">
            Newest first. Accept or reject without leaving the dashboard.
          </p>
        </div>
        <Link to={"jobs"} className="h-10 shrink-0">
          <Button type="button" text={"View All >"} btnType="secondary" />
        </Link>
      </div>

      <div className="flex flex-col gap-6 [&>div]:not-last:pb-4 divide-y-2 divide-gray-200">
        {isEmpty && <span className="text-center">Nothing for now.</span>}

        {applicationList?.map((list) => (
          <div key={list.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 gap-3 items-center">
              <div
                className={`h-11 w-11 shrink-0 rounded-full flex items-center justify-center text-white font-bold text-sm bg-linear-to-b ${gradients["blue"]}`}
              >
                {getInitials(list.fullName)}
              </div>
              <div className="flex min-w-0 flex-col">
                <h3 className="truncate font-bold -mt-0.5">{list.fullName}</h3>
                <span className="truncate text-[13px] -mt-0.5 font-semibold text-gray-400">
                  Applied for {list.job.title}. ({formattedDate(list.appliedAt)}
                  )
                </span>
              </div>
            </div>

            <div className="flex w-full flex-wrap items-center gap-2 sm:w-[28rem] sm:justify-end">
              <div className="hidden w-full shrink-0 sm:mr-auto sm:w-auto">
                <Badge
                  type={statusBadge[list.status.toLowerCase()]}
                  text={list.status.toLowerCase()}
                />
              </div>
              {list.status === "PENDING" && (
                <>
                  <div className="h-9 flex-1 basis-[calc(50%-0.25rem)] sm:w-24 sm:flex-none">
                    <Button
                      type="button"
                      onClick={() => acceptApplicant(list.id)}
                      text={
                        <>
                          <FiCheck size={16} />
                          Accept
                        </>
                      }
                      classname={
                        "inline-flex items-center justify-center gap-1.5 border border-emerald-200 bg-emerald-50! text-sm font-medium text-emerald-700! hover:border-emerald-300 hover:bg-emerald-100!"
                      }
                    />
                  </div>
                  <div className="h-9 flex-1 basis-[calc(50%-0.25rem)] sm:w-24 sm:flex-none">
                    <Button
                      type="button"
                      onClick={() => rejectApplicant(list.id)}
                      text={
                        <>
                          <FiX size={16} />
                          Reject
                        </>
                      }
                      classname={
                        "inline-flex items-center justify-center gap-1.5 border border-rose-200 bg-rose-50! text-sm font-medium text-rose-700! hover:border-rose-300 hover:bg-rose-100!"
                      }
                    />
                  </div>
                </>
              )}
              <div className="h-9 basis-full sm:w-24 sm:flex-none sm:basis-auto">
                <Button
                  text={"View"}
                  btnType="secondary"
                  type="button"
                  onClick={() => handleListOpen(list)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {openPopup && popupData && (
        <CompanyViewPopup
          setopenPopup={setopenPopup}
          data={popupData}
        />
      )}
    </div>
  );
};

const CompanyDashboard = () => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchAll = async () => {
    try {
      const [{ data: companyRes }, { data: jobsRes }] = await Promise.all([
        api.get("/api/companies/my"),
        api.get("/api/jobs/my", { params: { limit: 100 } }),
      ]);

      const companyData = companyRes?.data;
      const jobs = jobsRes?.data ?? [];

      const applicationsByJobs = jobs
        .map((e) => ({
          title: e.title,
          count: e._count?.applications ?? 0,
          id: e.id,
        }))
        .filter((e) => e.count >= 1);

      const recentApplications = (
        await Promise.all(
          applicationsByJobs.map((job) =>
            api
              .get(`/api/applications/jobs/${job.id}`, {
                params: { limit: 100 },
              })
              .then((res) =>
                
                (res.data?.data ?? []).map((a) => ({
                  
                  job: { id: job.id, title: job.title },
                  resumeUrl: a.resumeUrl || a.user.profile.resumeUrl,
                  skills: a.user?.profile?.skills,
                  message: a.message,
                  status: a.status,
                  appliedAt: a.appliedAt,
                  email: a.user?.email,
                  phone: a.user?.profile?.phone,
                  fullName:
                    a.user?.profile?.fullName ?? a.user?.email ?? "Unknown",
                  id: a.id,
                })),
              ),
          ),
        )
      )
        .flat()
        .sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt));

      const countJobStatus = (s) =>
        recentApplications.filter((e) => e.status === s).length;

      const byJobs = [...applicationsByJobs]
        .sort((a, b) => b.count - a.count)
        .slice(0, 4);

      setDetails({
        totalJobs: jobs.length,
        totalApplicants: applicationsByJobs.reduce((n, x) => n + x.count, 0),
        recentApplicants: recentApplications.slice(0, 6),
        byJobs,
        status: {
          pending: countJobStatus("PENDING"),
          accepted: countJobStatus("ACCEPTED"),
          rejected: countJobStatus("REJECTED"),
        },
        companyName: companyData?.name,
      });
      setError(false);
    } catch (err) {
      console.log("error while fetching company dashboard", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  if (loading) return <Loader />;

  if (error || !details) {
    return (
      <ErrorLoader
        title={"Couldnt load dashboard"}
        message="Please try again later"
      />
    );
  }

  const maxJobCount = Math.max(...details.byJobs.map((e) => e.count), 1);

  return (
    <>
      <div className="flex justify-between">
        <div>
          <h1 className="font-bold text-2xl">
            Good morning,{" "}
            <span className="text-red-500">{details.companyName || ""}</span>
          </h1>
          <p className="text-sm text-gray-400">
            Here is what is happening with your hiring today
          </p>
        </div>
        <div className="h-10  flex gap-4 items-center">
          
          <Link to={`post-job`} className="w-30">
            <Button
              type="button"
              classname={"font-medium bg-white"}
              btnType="primary"
              text={
                <>
                  <FiPlus className="mr-1" /> Post a job{" "}
                </>
              }
            />
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex min-h-[20rem]  flex-col gap-4 py-4 px-5 border border-gray-300 bg-white rounded-2xl">
          <div>
            <h2 className="font-bold text-xl">Application status</h2>
            <p className="text-sm text-gray-400">
              All time, {details.totalApplicants} applications
            </p>
          </div>
          <div className="flex gap-5    flex-col lg:flex-row items-start">
            <BarGraph
              status={details.status}
              totalApplicants={details.totalApplicants}
            />
            <div className="flex flex-col w-full   gap-2">
              {Object.keys(details.status).map((s) => (
                <div key={s} className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        style={{ backgroundColor: barGraphColor[s] }}
                        className="w-2.5 h-2.5 rounded-full"
                      ></div>
                      <span className="capitalize font-semibold">{s}</span>
                    </div>
                    <div className="flex gap-2 font-semibold items-center">
                      <span>{details.status[s]}</span>
                      <span className="text-[12px] text-gray-500">
                        {getPercent(details.status, s)}%
                      </span>
                    </div>
                  </div>
                  <div className="grow h-2 rounded-2xl bg-gray-300/80">
                    <div
                      style={{
                        width: getPercent(details.status, s) + "%",
                        backgroundColor: barGraphColor[s],
                      }}
                      className="rounded-2xl h-full"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-[20rem] flex-col gap-4 py-4 px-5 border border-gray-300 bg-white rounded-2xl">
          <div className="flex justify-between">
            <div>
              <h2 className="font-bold text-xl">Applicants by job</h2>
              <p className="text-sm text-gray-400">
                All time, {details.totalJobs} jobs
              </p>
            </div>
            <Link to={"jobs"} className="w-30 h-10">
              <Button type="button" text={"All jobs"} btnType="secondary" />
            </Link>
          </div>
          <div className="flex h-full flex-col gap-3">
            {details.byJobs.length === 0 && (
              <span className="text-center text-gray-400">
                No applicants yet.
              </span>
            )}
            {details.byJobs.map((j) => (
              <div key={j.id} className="flex w-full flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="min-w-0 truncate">{j.title}</span>
                  <div className="shrink-0">
                    <span>{j.count}</span>
                    <span className="text-[12px] ml-2 text-gray-500">
                      applicants
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-2xl bg-gray-300/80">
                  <div
                    style={{ width: (j.count / maxJobCount) * 100 + "%" }}
                    className="rounded-2xl h-full bg-purple-700"
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RecentApplication
        applicationList={details.recentApplicants}
        fetchData={fetchAll}
      />
    </>
  );
};

export default CompanyDashboard;
