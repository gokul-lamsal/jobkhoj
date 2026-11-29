import { useContext, useEffect, useState } from "react";
import {
  badgeType,
  formattedDate,
  getInitials,
  gradients,
} from "../../components/helpers/ColorAndBadge";
import { FaRegBookmark } from "react-icons/fa";
import Badge from "../../components/global/Badge";
import { MdEventNote, MdOutlineLocationOn } from "react-icons/md";
import { FiBriefcase, FiDollarSign } from "react-icons/fi";
import { CiClock2 } from "react-icons/ci";
import { Link, useParams } from "react-router-dom";
import Button from "../../components/global/Button";
import { LuUsers } from "react-icons/lu";
import CompanyCard from "../../components/helpers/CompanyCard";
import SeekerApplyPopup from "./SeekerApplyPopup";
import { AuthContext } from "../../context/AuthContext";
import api from "../../components/api/api";
import Loader from "../../components/helpers/Loader";
import Tag from "../../components/global/Tag";
const SeekerJobPage = () => {
  const onlyUrl = (url) => {
    const splitUrl = url.split("https://");
    if (splitUrl.length < 2) return url;
    return splitUrl[splitUrl.length - 1];
  };

  const [jobInfo, setJobInfo] = useState({
    id: 1,
    title: "Frontend Developer",
    jobType: "Full time",
    location: "Lalitpur, Nepal",
    salary: "NPR 50k-70k",
    postedAt: "2 days ago",
    applyBefore: "30 Nov 2026",
    applicants: "24 so far",

    about:
      "We are looking for a Frontend Developer to build fast, accessible interfaces for our SaaS products. You will work closely with designers and backend engineers to ship features every week.",

    responsibilities: [
      "Build responsive pages with React and Tailwind CSS",
      "Connect screens to REST APIs and handle loading and error states",
      "Review code and improve performance across the app",
    ],

    requiredSkills: ["React", "Tailwind CSS", "REST APIs", "Git", "JavaScript"],

    company: {
      id: "comp_01",
      name: "TechCorp Pvt Ltd",
      initials: "TC",
      location: { isRemote: false, city: "Lalitpur, Nepal" },
      description:
        "TechCorp is a leading industry player focusing on innovative solutions.",
      website: "https://techcorp.com",
    },

    moreFromCompany: [
      {
        id: 2,
        title: "Full Stack Engineer",
        company: "InnoLabs",
        initials: "IL",
        accentColor: "blue",
        jobType: "Full time",
      },
      {
        id: 3,
        title: "UI/UX Designer",
        company: "InnoLabs",
        initials: "IL",
        accentColor: "blue",
        jobType: "Contract",
      },
      {
        id: 4,
        title: "DevOps Intern",
        company: "Global Solutions",
        initials: "GS",
        accentColor: "green",
        jobType: "Internship",
      },
    ],
  });
  const [jobInfos, setJobInfos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [moreJobs, setMorejobs] = useState(null);

  const [openSeekerPopup, setSeekerPopup] = useState(false);
  const { token, user } = useContext(AuthContext);
  const { id } = useParams();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(`/api/jobs/${id}`);
        const getJobs = await api.get(
          `/api/companies/${res.data.data.companyId}`,
        );
        setJobInfos(res.data.data);
        const onlyJobs = getJobs.data.data.jobs;
        const filterJobs = onlyJobs.filter((e) => e.id != id);
        setMorejobs(filterJobs);
        console.log(filterJobs);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);
  if (loading) return <Loader />;

  const checkUser = () => {
    return user && user.role === "seeker";
  };
  const openApply = () => {
    if (checkUser()) {
      setSeekerPopup((prev) => !prev);
    } else {
      return alert("Not allowed, please login");
    }
  };
  const saveJob = () => {
    if (!checkUser()) return alert("Not allowed, please login");
  };
  return (
    <main>
      {openSeekerPopup && <SeekerApplyPopup setSeekerPopup={setSeekerPopup} />}

      <section className="flex gap-5">
        <div className=" flex flex-col gap-4 my-4 py-6 w-[75%]">
          <div className="flex flex-col gap-5 border-2 rounded-xl px-5 py-5 border-gray-200 bg-white cursor-pointer">
            {/* Header */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex gap-4">
                <div className="h-12 w-12 shrink-0 rounded-xl text-white flex items-center justify-center font-bold text-lg bg-purple-700">
                  {getInitials(jobInfos.title)}
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-bold text-xl leading-tight text-gray-900">
                    {jobInfos.title}
                  </h3>
                  <span className="text-sm font-medium text-gray-500">
                    {jobInfos.company.name}
                  </span>
                </div>
              </div>
              <div className="shrink-0">
                <Badge
                  type={badgeType[jobInfos.type]}
                  text={jobInfos.type}
                />
              </div>
            </div>

            {/* info */}
            <div className="text-gray-500 flex flex-wrap text-sm gap-x-5 gap-y-2 pl-16 items-center">
              <div className="flex items-center gap-1">
                <MdOutlineLocationOn size={16} className="text-gray-400" />
                <span>{jobInfos.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <FiDollarSign size={16} className="text-gray-400" />
                <span>{jobInfos.salary}</span>
              </div>
              <div className="flex items-center gap-1">
                <CiClock2 size={16} className="text-gray-400" />
                <span>{`Apply before ${formattedDate(jobInfos.deadline)}`}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-start gap-3 items-center">
              <div className="h-10">
                <Button onClick={openApply} type="button" text={"Apply now"} />
              </div>
              <div className="h-10">
                <Button
                  type="button"
                  btnType="secondary"
                  onClick={saveJob}
                  text={
                    <>
                      <FaRegBookmark size={16} className="mr-1" />
                      Save Job
                    </>
                  }
                />
              </div>
            </div>
          </div>

          {/* About  div*/}

          <div className="flex flex-col gap-7 border-gray-200 border-2 px-6 bg-white  py-6 rounded-xl">
            <div className="flex flex-col gap-3">
              <h2 className="font-bold text-lg text-gray-900">
                About the role
              </h2>
              <p className="text-sm leading-relaxed text-gray-600">
                {jobInfos.description}
              </p>
            </div>

            {/* Skills */}
            <div className="flex flex-col gap-3">
              <h2 className="font-bold text-lg text-gray-900">
                Required skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {jobInfo.requiredSkills.map((skill, i) => (
                  <Tag tag={skill} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5 my-4 py-6">
          {/* Job overview */}
          <div className="flex flex-col gap-5 border-2   border-gray-200 bg-white rounded-xl px-5 py-6">
            <h2 className="font-bold text-lg text-gray-900">Job Overview</h2>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                <MdEventNote size={18} className="text-gray-400" /> Posted
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {formattedDate(jobInfos.createdAt)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                <CiClock2 size={18} className="text-gray-400" /> Apply before
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {formattedDate(jobInfos.deadline)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                <FiBriefcase size={18} className="text-gray-400" /> Job type
              </span>
              <Badge
                type={badgeType[jobInfos.type]}
                text={jobInfos.type}
              />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                <FiDollarSign size={18} className="text-gray-400" /> Salary
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {jobInfos.salary}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                <LuUsers size={18} className="text-gray-400" /> Applicants
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {jobInfos._count.applications}
              </span>
            </div>
          </div>

          <CompanyCard
            isBrowse={true}
            id={jobInfos.company.id}
            companyLink="/seeker/company/{id}"
            accentColor={"purple"}
            name={jobInfos.company.name}
            initials={getInitials(jobInfos.company.name)}
            location={jobInfos.company.location}
            description={jobInfos.company.description}
            website={jobInfos.company.website}
          />

          {/* More from this company */}
          <div className="flex flex-col gap-5 border-2   border-gray-200 bg-white rounded-xl px-5 py-6">
            <h2 className="font-bold text-lg text-gray-900">
              More from this company
            </h2>
            {moreJobs.map((j) => (
              <Link key={j.id} to={`/seeker/browse/${j.id}`}>
                <div className="flex gap-3 justify-between items-center hover:scale-105 transition-all duration-200">
                  <div className="flex gap-3 items-center min-w-0">
                    <div
                      className={`h-12 w-12 shrink-0 rounded-xl flex items-center justify-center text-white font-bold text-lg bg-linear-to-b ${gradients[j.type]}`}
                    >
                      {getInitials(j.title)}
                    </div>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <h3 className="font-semibold text-base text-gray-900 truncate">
                        {j.title}
                      </h3>
                      <span className="text-xs font-medium text-gray-500">
                        {j.company}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <Badge
                      type={badgeType[j.type]}
                      text={j.type}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default SeekerJobPage;
