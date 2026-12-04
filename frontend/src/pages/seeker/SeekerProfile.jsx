import React, { useCallback, useContext, useEffect, useState } from "react";
import Badge from "../../components/global/Badge";
import { FiUser, FiPhone, FiPlus } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import { FaRegClock, FaRegFile } from "react-icons/fa";
import Button from "../../components/global/Button";
import { LuEye } from "react-icons/lu";
import { FiUpload } from "react-icons/fi";
import Loader from '../../components/helpers/Loader'
import api from "../../components/api/api";
import ErrorLoader from "../../components/helpers/ErrorLoader";
import { getInitials, SKILL_OPTIONS } from "../../components/helpers/ColorAndBadge";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import Select from "react-dropdown-select";
import { MdOutlineFileDownload } from "react-icons/md";


export const SeekerResume = () => {

  const [resume, setResume] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  const loadResume = useCallback(async () => {
    try {
      const { data } = await api.get("/api/users/profile");
      setResume(data?.data?.resumeUrl ?? null);
    } catch {
      setResume(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadResume();
  }, [loadResume]);

  const handleResumeUpload = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";

    if (!f) return;

    const formData = new FormData();
    formData.append("resume", f);

    setIsUploading(true);
    try {
      const res = await api.post("/api/users/profile/resume", formData);
      const nextUrl = res.data?.data?.resumeUrl;

      if (nextUrl) {
        setResume(nextUrl);
      } else {
        await loadResume();
      }
      toast.success("Resume uploaded");
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

   const redirectUrl = resume ? import.meta.env.VITE_API_URL + resume : null;


  const fileName = resume
    ? `Your-Resume.${resume.split("/").pop()?.split(".").pop()?.toUpperCase() || "PDF"}`
    : "No file chosen";

  return (
    <div className="bg-white border border-gray-300 rounded-2xl shadow-sm px-5 py-6 md:px-5 md:py-6 flex flex-col justify-center gap-3 ">
      <div>
        <h2 className="font-bold text-2xl">Resume</h2>
      </div>

      <div className="flex bg-gray-100 border border-gray-200 rounded-xl w-full h-[5rem] items-center">
        <div className="bg-rose-200 h-[3rem] w-[3rem] rounded-xl mx-4 flex justify-center items-center text-rose-600 shrink-0">
          <FaRegFile size={22} />
        </div>

        <label htmlFor="resume-upload" className="text-[12px] cursor-pointer flex-1 min-w-0 pr-3">
          <p className="text-sm font-medium text-slate-900 truncate">
            {isLoading ? "Loading..." : fileName}
          </p>
          <input
            accept=".pdf,.doc,.docx"
            onChange={handleResumeUpload}
            type="file"
            name="file"
            className="hidden"
            id="resume-upload"
            disabled={isLoading || isUploading}
          />
          {resume ? (
            <p className="text-[12px] text-gray-400">
              {isUploading ? "Uploading..." : "Click Replace to update"}
            </p>
          ) : (
            <p className="text-[12px] text-gray-400">
              {isUploading ? "Uploading..." : "Click to upload a file"}
            </p>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {resume ? (
          <a href={redirectUrl} target="_blank" rel="noopener noreferrer">
            <Button
              type="button"
              btnType="secondary"
              text={
                <>
                  <MdOutlineFileDownload className="mr-1" />
                  Download
                </>
              }
              classname="font-medium bg-white w-full"
            />
          </a>
        ) : (
          <Button
            type="button"
            btnType="secondary"
            text={
              <>
                <MdOutlineFileDownload className="mr-1" />
                Download
              </>
            }
            classname="font-medium bg-white w-full opacity-50 cursor-not-allowed"
            disabled
          />
        )}

        <label htmlFor="resume-upload" className="cursor-pointer">
          <Button
            type="button"
            btnType="secondary"
            text={
              <>
                <FiUpload className="mr-1" />
                {resume ? "Replace" : "Upload"}
              </>
            }
            classname="font-medium bg-white pointer-events-none w-full"
          />
        </label>
      </div>

      <div>
        <p className="text-[12px] text-gray-400">PDF or DOC, Max 5 MB.</p>
      </div>
    </div>
  );
};


const SeekerProfile = () => {
  const profileInit = {
    "fullName": "",
    "bio": "",
    "skills": "",
    "phone": "",
    "location": "",
  }
  const [Isloading, setIsLoading] = useState(true)
  const [btnIsloading, setBtnIsLoading] = useState(false)
  const [profile, setProfile] = useState(null)
  const [isNewProfile, setIsNewProfile] = useState(false) // tracks if profile doesn't exist yet
  const [skill, setSkill] = useState({
    list: [],
    current: []
  })
  const { user } = useContext(AuthContext)
  const formatSkills = (skills) =>
    (skills || "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);

  const applyProfileData = (data) => {
    const { id, userId, createdAt, updatedAt, user, resumeUrl: _resumeUrl, skills, ...profileData } = data;
    const currentSkills = formatSkills(skills || "");

    setProfile(profileData);
    setIsNewProfile(false);
    setSkill(prev => ({
      current: currentSkills,
      list: [
        ...SKILL_OPTIONS,
        ...prev.list,
        ...currentSkills.map(s => ({ value: s, label: s })),
      ].filter((item, i, arr) => arr.findIndex(e => e.value === item.value) === i),
    }));
  };

  const fetchData = async () => {
    try {
      const res = await api.get("/api/users/profile");
      applyProfileData(res.data.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setProfile(profileInit);
        setIsNewProfile(true);
        setSkill({
          list: [...SKILL_OPTIONS],
          current: []
        });
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData()
  }, [])

  if (Isloading) return <main className="flex items-center"><Loader /></main>
  if (!profile) return <main className="flex items-center"><ErrorLoader message="Error occured" title={"idk what"} /></main>

  const handleChange = (e) => {
    setProfile(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async () => {
    try {
      setBtnIsLoading(true);
      const payload = { ...profile, skills: skill.current.join(", ") };


      const updateRes = isNewProfile
        ? await api.post("/api/users/profile", payload)
        : await api.put("/api/users/profile", payload);

      applyProfileData(updateRes.data.data);
      toast.success(isNewProfile ? "Profile created." : "Profile updated.");
    } catch (err) {
      toast.error(isNewProfile ? "Couldn't create profile." : "Couldn't update profile.");
    } finally {
      setBtnIsLoading(false);
    }
  };

  return (
    <main>
      <section>
        <div className="pt-10 pb-5">
          <h1 className="font-bold text-2xl">My profile</h1>
          <p className="text-sm text-gray-400">
            companies see this when you apply.
          </p>
        </div>
        {
          isNewProfile && (<div className="flex flex-col gap-4 mb-5 bg-yellow-100 rounded-xl p-4 shadow-sm">
            <div className="flex gap-2 ">
              <span>
                <FaRegClock size={20} color="orange" />
              </span>
              <div className="flex flex-col">
                <p className="text-sm font-semibold text-orange-600">
                  Please fill your details and submit to create your SEEKER profile.
                </p>

              </div>
            </div>
          </div>)
        }
        <div className="flex flex-col gap-2 pb-5 md:flex-row md:gap-5 md:pb-5">
          <div className="flex flex-col gap-3">
            <div className="bg-white border border-gray-300 rounded-2xl shadow-sm px-5 py-6 md:px-5 md:py-6 flex flex-col items-center justify-center gap-3 ">
              <div className="p-2 w-15 md:w-30 h-15 md:h-30 text-white font-bold bg-linear-to-r  from-fuchsia-600 to-purple-600 rounded-full flex justify-center items-center tracking-wider text-xl md:text-3xl">
                {getInitials(profile.fullName)}
              </div>
              <div className="flex flex-col justify-center items-center ">
                <p className="font-bold text-2xl truncate max-w-[10ch]">{profile.fullName}</p>
                <p className="text-[14px] text-gray-400">
                  {user.email}
                </p>
              </div>
            </div>

            <div>
              <SeekerResume />
            </div>
          </div>

          <div className="grow flex flex-col gap-3">
            <div className="bg-white border border-gray-300 rounded-2xl shadow-sm px-5 py-6 flex flex-col justify-center gap-3">
              <h1 className="font-bold text-2xl">Personal information</h1>
              <form >
                <div className="w-full flex gap-5">
                  <div className="flex flex-col gap-2 w-[50%]">
                    <label htmlFor="name">Full name</label>
                    <div className=" w-full flex  items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
                      <p><FiUser color="gray" /></p>
                      <input onChange={handleChange} type="text" name="fullName" id="name" placeholder={"Your name here"} value={profile.fullName} className="outline-none w-full" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 w-[50%]">
                    <label htmlFor="phone">phone</label>
                    <div className="flex  items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
                      <p><FiPhone color="gray" /></p>
                      <input onChange={handleChange} type="text" name="phone" id="phone" placeholder={"Enter your phone here"} className="outline-none w-full" value={profile.phone} />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full mt-4">
                  <label htmlFor="location">Location</label>
                  <div className="flex  items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
                    <p ><IoLocationOutline color="gray" /></p>
                    <input onChange={handleChange} type="text" name="location" id="location" placeholder={"Your location here"} className="outline-none w-full" value={profile.location} />
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full mt-4">
                  <label htmlFor="bio">Bio</label>
                  <div className="flex justify-center items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
                    <textarea onChange={handleChange} name="bio" id="bio" placeholder={"Your bio here"} className="outline-none w-full h-[8rem] resize-none" value={profile.bio} />
                  </div>
                </div>
                <p className="text-[14px] text-gray-400 py-2">A short introduction shown to companies.</p>
              </form>
            </div>
            <div className="bg-white border border-gray-300 rounded-2xl shadow-sm px-5 py-6 flex flex-col justify-center gap-3 w-full">
              <div>
                <h1 className="font-bold text-2xl">Skills</h1>
              </div>
              <div >
                <Select
                  options={skill.list}
                  values={skill.list.filter(option => skill.current.includes(option.value))}
                  multi
                  searchable
                  onChange={(values) => setSkill(prev => ({ ...prev, current: values.map(e => e.value) }))}
                  dropdownHeight="300px"
                  dropdownPosition="bottom"
                  direction="ltr"
                />
              </div>
              <div>
                <p className="text-[12px] text-gray-400">used for job matching and shown in your applications.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end items-center py-5">
          <div className="flex gap-2 h-[3rem] w-[35%] md:w-[18%]">
            <Button type='button' text={"Save Profile"} onClick={handleSubmit} isLoading={btnIsloading} />
          </div>
        </div>
      </section>
    </main>
  );
};

export default SeekerProfile;