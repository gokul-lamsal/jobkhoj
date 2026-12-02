import { AiOutlineThunderbolt } from "react-icons/ai";
import { PiBag } from "react-icons/pi";
import { IoMdTime } from "react-icons/io";
import { TbBrandDatabricks } from "react-icons/tb";
import { LuUser } from "react-icons/lu";
import { MdOutlineMail } from "react-icons/md";
import { FiSend } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import SearchBar from "../../components/helpers/SearchBar";
import LatestOpening from "../../components/helpers/LatestOpening";
import { useState } from "react";

const popularTags = ["tailwind", "html", "intern", "javascript", "css"];

const stats = [
  { value: "10+", label: "open roles right now." },
  { value: "5+", label: "approved companies." },
  { value: "1 click", label: "to apply with your profile." },
];

const jobTypes = [
  {
    title: "Internship",
    desc: "Start your career",
    icon: AiOutlineThunderbolt,
    color: "bg-purple-100 text-purple-700",
    label: "INTERNSHIP"
  },
  {
    title: "Full time",
    desc: "Stable, long term roles",
    icon: PiBag,
    color: "bg-blue-100 text-blue-700",
    label: "FULL_TIME"

  },
  {
    title: "Part time",
    desc: "Flexible hours",
    icon: IoMdTime,
    color: "bg-orange-100 text-orange-400",
      label: "PART_TIME"

  },
  {
    title: "Contract",
    desc: "Project based work",
    icon: TbBrandDatabricks,
    color: "bg-green-200 text-green-700",
    label: "CONTRACT"

  },
];

const steps = [
  {
    title: "1. Create your profile",
    desc: "Sign up as a job seeker, add your skills and upload your resume.",
    icon: LuUser,
  },
  {
    title: "2. Verify your email",
    desc: "Confirm your account with a 6 digit code sent to your inbox.",
    icon: MdOutlineMail,
  },
  {
    title: "3. Apply in one click",
    desc: "Send your application and track its status in real time.",
    icon: FiSend,
  },
];


const Home = () => {
  const navigate = useNavigate()
  const [filter, setFilter] = useState({
    location: "",
    search: "",
  })
  const filterChange = (e) => {
    setFilter(prev => ({ ...prev, [e.target.name]: e.target.value }))

  }
  const handleSearch = (e) => {
    e.preventDefault()
    const createParams =
      Object.fromEntries(
        Object.entries(filter).filter(([key, value]) => value !== "")
      )
    const getParams = new URLSearchParams(createParams).toString();
    const redirectUrl = getParams ? `/browse?${getParams}` : "/browse";
    navigate(redirectUrl);

  }
  return (
    <main >
      <section className="flex flex-col justify-center items-center gap-3   py-8 bg-linear-to-b from-indigo-50 via-indigo-50/40 to-white">
        <div className="flex flex-col mt-6 gap-4 items-center text-center">
          <h1 className="text-5xl font-extrabold">
            Find the internship or job
            <br />
            that <span className="text-primary">fits you</span>.
          </h1>
          <p className="text-[18px] text-gray-500 max-w-xl">
            Browse openings from verified companies, apply in one click and
            follow every application from one place.
          </p>
        </div>
        {/* Search bar */}
        <form onSubmit={handleSearch}>
          <SearchBar onChange={filterChange} filter={filter} setFilter={setFilter} />
        </form>


        {/* Popular tags */}
        <div className="flex gap-2.5 mt-3 text-sm items-center">
          <span className="text-gray-700">Popular:</span>
          {popularTags.map((tag) => (
            <Link to={`/browse?search=${tag}`}>
              <span key={tag} className="text-gray-600 rounded-lg px-3 py-0.5 cursor-pointer bg-blue-200/30">
                {tag}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="  pt-8 mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((item) => (
            <div
              key={item.value}
              className="flex gap-3 items-center border-2 border-gray-300 bg-white p-4 rounded-xl"
            >
              <h2 className="text-2xl font-bold text-primary">{item.value}</h2>
              <p className="text-sm text-gray-500">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Latest openings */}
      <LatestOpening />

      {/* Browse by job type */}
      <section className="flex flex-col gap-4   pt-8 mb-8">
        <h2 className="text-xl font-bold">Browse by job type</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {jobTypes.map((job, i) => (
            <Link to={`/browse?type=${job.label}`}  key={i}>
              <div
                
                className="flex group gap-3 items-center border-2 transition-all duration-200 cursor-pointer bg-white border-gray-300 hover:shadow-md shadow-gray-300 p-6 rounded-xl"
              >
                <job.icon
                  size={40}
                  className={` p-2 rounded-xl font-bold ${job.color}`}
                />
                <div className="flex flex-col">
                  <p className="text-md font-bold">{job.title}</p>
                  <p className="text-gray-500 text-[12px]">{job.desc}</p>
                </div>
                <span className="ml-auto text-xl  text-gray-400 group-hover:text-blue-400 transition-all duration-200">
                  &gt;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="flex flex-col gap-8   pt-12 pb-8 mb-10 border-b border-t border-gray-300 bg-white">
        <div className="flex flex-col justify-center items-center text-center">
          <h2 className="text-2xl font-extrabold">How it works</h2>
          <p className="text-lg text-gray-500">
            Three simple steps to your next role.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-10">
          {steps.map((s, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 items-center text-center p-6"
            >
              <s.icon
                size={45}
                className="p-2 bg-indigo-200 mb-1.5 text-indigo-400 rounded-xl"
              />
              <p className="font-bold text-lg">{s.title}</p>
              <p className="text-[16px] text-gray-500 max-w-[30ch]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="   mx-10 mb-15">
        <div className="flex  justify-between items-center   rounded-3xl bg-linear-to-r from-indigo-600  to-indigo-900 px-8 py-12">
          <div>
            <h2 className="text-2xl font-extrabold text-white">
              Hiring? Post your first job.
            </h2>
            <p className="text-[15px] mt-2 text-gray-300 max-w-md">
              Create a company account. Our team reviews every company before it
              can post, so job seekers can trust what they see.
            </p>
          </div>
          <Link to="/register?type=company" >
            <button className="px-4 py-2  text-[16px] border-2 cursor-pointer font-bold text-indigo-700 bg-white rounded-xl">
              Register your company
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;