import React, { useEffect, useState } from "react";
import PostedJobCard from "../../components/helpers/PostedJobCard";
import Badge from "../../components/global/Badge";
import { badgeType, formattedDate, getInitials } from "../../components/helpers/ColorAndBadge";
import Button from "../../components/global/Button";
import { FiEdit3 } from "react-icons/fi";
import { CiLocationOn } from "react-icons/ci";
import ApplicantsCard from "../../components/helpers/ApplicantsCard";
import Loader from "../../components/helpers/Loader";
import ErrorLoader from "../../components/helpers/ErrorLoader";
import { Link, useParams } from "react-router-dom";
import api from "../../components/api/api";
import { modal } from "../../components/helpers/Modal";
import { toast } from "react-toastify";


const CompanyApplicants = () => {
  const applicantsData = {
    breadcrumb: {
      parent: "My jobs",
      current: "Backend Intern",
    },
    decisionMessage: "Decision made. Candidate was notified.",
  };
  const [jobData, setJobData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applicantData, setApplicantsData] = useState(null);
  const { id } = useParams();

  const [currentStatus, setCurrentStatus] = useState("All");

  const fetchData = async () => {
    try {
      const res = await api.get(`/api/jobs/${id}`);
      const response = await api.get(`/api/applications/jobs/${id}?limit=100`)
      setJobData(res.data.data);
      setApplicantsData(response.data.data);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleDecision = async (id, status) => {
    try {
      await api.put(`/api/applications/${id}/status`, { status });
      toast.success(status === "ACCEPTED" ? "Applicant accepted" : "Applicant rejected");
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };
  const acceptApplicant = (id) => {
    modal.positive(
      "Accept Applicant?",
      "This applicant will be accepted for the job. They will see their application status as Accepted.",
      () => handleDecision(id, "ACCEPTED")
    )
  }
  const rejectApplicant = (id) => {
    modal.negative(
      "Reject Applicant?",
      "This applicant will be rejected for the job. They will see their application status as Rejected.",
      () => handleDecision(id, "REJECTED")
    )
  }

  if (loading) return <Loader />;
  if (!jobData || !applicantData) return <ErrorLoader />;
  return (
    <div>
      <div className="flex items-center gap-2 text-sm">
        <p className="text-gray-400">{applicantsData.breadcrumb.parent}</p>

        <p className="text-gray-400">&gt;</p>

        <p className="font-semibold text-gray-800">{jobData.title}</p>
      </div>

      <div className="mt-5 flex items-start gap-4">
        <div className="flex h-[4rem] w-[4rem] shrink-0 items-center justify-center rounded-2xl bg-linear-to-r from-blue-500 to-blue-700">
          <div className="text-2xl font-bold text-white">
            {getInitials(jobData.title)}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <h1 className="truncate text-3xl font-bold">
            {jobData.title}: Applicants
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
            <Badge
              type={badgeType[jobData.type]}
              text={jobData.type}
            />
            <span className="flex items-center gap-1.5">
              <CiLocationOn size={16} className="shrink-0" />
              {jobData.location}
            </span>
            <span>ending {formattedDate(jobData.deadline)}</span>
          </div>
        </div>

        <Link to={`/employer/edit-job/${id}`} className="shrink-0">
          <Button
            type="button"
            text={
              <>
                <FiEdit3 className="mr-1" />
                Edit Job
              </>
            }
            btnType="secondary"
            className="text-gray-600 "
          />
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {["All", "pending", "Accepted", "Rejected"].map((e) => {
          return (
            <button
              onClick={() => setCurrentStatus(e)}
              key={e}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-[14px] font-semibold capitalize transition-all duration-200 ease-in-out ${e === currentStatus ? "bg-primary border-primary text-white" : "border-gray-300 bg-white text-gray-600 hover:border-gray-400"}`}
            >
              {e}
              <span className={`text-[12px] ${e === currentStatus ? "text-white/80" : "text-gray-400"}`}>
                {Math.floor(Math.random() * 4) + 1}
                {/* Aaile ko lagi random number , paxi backend bata aauxa , maybe lol */}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        {applicantData.map((applicants) => {
          return (
            <ApplicantsCard
              key={applicants.id}
              name={applicants.user.profile?.fullName}
              initials={getInitials(applicants.user.profile?.fullName)}
              email={applicants.user.email}
              phone={applicants.user.profile?.phone}
              skills={applicants.user.profile?.skills.split(",")}
              id={applicants.id}
              coverletter={applicants.message}
              appliedDate={formattedDate(applicants.appliedAt)}
              status={applicants.status}
              resumeUrl={applicants.resumeUrl || applicants.user.profile.resumeUrl}
              onAccept={() => acceptApplicant(applicants.id)}
              onReject={() => rejectApplicant(applicants.id)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CompanyApplicants;
