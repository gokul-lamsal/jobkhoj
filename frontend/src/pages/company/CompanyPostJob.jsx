import React, { useEffect, useState } from "react";
import { BsCurrencyDollar } from "react-icons/bs";
import { FiBriefcase, FiPhone, FiPlus, FiSend, FiUser } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import { SearchDropDown } from "../../components/helpers/SearchBar";
import Badge from "../../components/global/Badge";
import PostedJobCard from "../../components/helpers/PostedJobCard";
import { FaExclamationCircle } from "react-icons/fa";
import Button from "../../components/global/Button";
import Tag from "../../components/global/Tag";
import Loader from "../../components/helpers/Loader";
import api from "../../components/api/api";
import { toast } from "react-toastify";
import { getInitials } from "../../components/helpers/ColorAndBadge";
import Select from "react-dropdown-select";

function CompanyPostJob() {
  const init = {
    title: "",
    description: "",
    location: "",
    salary: "",
    type: "",
    skills: [],
    deadline: "",
  };
  const [data, setData] = useState(init);
  const [selectedType, setSelectedType] = useState(null);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [btnloading, setBtnLoading] = useState(false);

  const [salary, setSalary] = useState({
    minSalary: "",
    maxSalary: "",
  });
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(`/api/companies/my`);
        setCompany(res.data.data);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  if (loading) return <Loader />;
  const SKILL_OPTIONS = [
    { value: "HTML", label: "HTML" },
    { value: "CSS", label: "CSS" },
    { value: "JavaScript", label: "JavaScript" },
    { value: "React", label: "React" },
    { value: "Tailwind", label: "Tailwind" },
    { value: "Node.js", label: "Node.js" },
  ]

  const handleChange = (e) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const getFormattedSalary = () => {
    return `NPR ${Number(salary.minSalary) / 1000}k - ${Number(salary.maxSalary) / 1000}k`;
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalSalary = getFormattedSalary()
    const tempData = {
      ...data,
      salary: finalSalary,
      skills: data.skills.join(", "),
      type: selectedType
    };
    const isValidated = () =>
      Object.values(tempData).every(
        (i) => (i !== null) && (i !== undefined) && (String(i).trim().length > 0)
      );
    if (!isValidated()) {
      return toast.error("Please fill all the details.")
    }


    try {
      setBtnLoading(true);
      await api.post("/api/jobs", tempData);
      toast.success("Job posted successfully.");
    } catch (err) {
      toast.error("Please try again!");
    } finally {
      setData(init);
      setSelectedType(null)
      setSalary({
        minSalary: "",
        maxSalary: "",
      })
      setBtnLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between">
        <div>
          <h1 className="font-bold text-2xl">Post a new job</h1>
          <p className="text-sm text-gray-400">
            Fill in the details. You can edit or close the job later.
          </p>
        </div>
      </div>
      <div className="flex gap-6">
        <form
          action=""
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 w-[70%]"
        >
          <div className="border bg-white border-gray-300 rounded-2xl shadow-sm">
            <div className="bg-white rounded-2xl px-5 py-6 flex flex-col justify-center gap-3">
              <h1 className="font-bold text-lg">Job details</h1>

              <div>
                <div className="flex gap-5">
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex flex-col w-full gap-2">
                      <label htmlFor="title">
                        job title <span className="text-red-500">*</span>
                      </label>
                      <div className="flex h-11 items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
                        <p>
                          <FiBriefcase color="gray" />
                        </p>

                        <input
                          type="text"
                          name="title"
                          id="title"
                          placeholder="Frontend Developer"
                          className="outline-none w-full"
                          onChange={handleChange}
                          value={data.title}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <div className="flex flex-col gap-2 w-[50%]">
                        <label htmlFor="location">
                          Location <span className="text-red-500">*</span>
                        </label>
                        <div className="flex h-11  items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
                          <p>
                            <IoLocationOutline color="gray" />
                          </p>

                          <input
                            type="text"
                            name="location"
                            id="location"
                            placeholder="Lalitpur, Nepal"
                            className="outline-none w-full"
                            onChange={handleChange}
                            value={data.location}
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 w-[50%]">
                        <label htmlFor="jobType">
                          Job type <span className="text-red-500">*</span>
                        </label>
                        <div className="flex h-11 items-center shrink-0 border border-purple-600 rounded-md focus-within:ring-4 focus-within:ring-purple-100">
                          <div className="w-full h-full relative   text-base text-gray-700 outline-none bg-transparent cursor-pointer">
                            <SearchDropDown
                              selectedType={selectedType}
                              title={"Job type"}
                              dropDownOptions={[
                                "INTERNSHIP",
                                "FULL_TIME",
                                "PART_TIME",
                                "CONTRACT",
                              ]}
                              setSelectedType={setSelectedType}
                            />
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">
                          Internship, Full time, Part time or Contract.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <div className="flex flex-col gap-2 w-[50%]">
                        <label htmlFor="salary">
                          Salary <span className="text-red-500">*</span>
                        </label>
                        <div className="flex h-11 items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
                          <div className="flex gap-1 items-center">
                            <p>
                              <BsCurrencyDollar color="gray" />
                            </p>
                            <input
                              type="text"
                              placeholder="Min-Salary"
                              value={salary.minSalary}
                              className="outline-none w-[50%]"
                              onChange={(e) =>
                                setSalary({
                                  ...salary,
                                  minSalary: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div>
                            <span className="h-6 w-0.2 border border-gray-300"></span>
                          </div>

                          <div className="flex gap-1 items-center">
                            <p>
                              <BsCurrencyDollar color="gray" />
                            </p>
                            <input
                              type="text"
                              placeholder="Max-Salary"
                              value={salary.maxSalary}
                              className="outline-none w-[50%]"
                              onChange={(e) =>
                                setSalary({
                                  ...salary,
                                  maxSalary: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">
                          Optional. Text is fine.
                        </p>
                      </div>

                      <div className="flex flex-col gap-2 w-[50%]">
                        <label htmlFor="date">Application deadline </label>
                        <div
                          onClick={(e) => e.target.showPicker()}
                          className="flex h-11  items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 "
                        >
                          <input
                            type="date"
                            name="date"
                            id="date"
                            value={
                              data.deadline ? data.deadline.split("T")[0] : ""
                            }
                            onChange={(e) => {
                              const isoDate = e.target.value
                                ? new Date(e.target.value).toISOString()
                                : "";
                              setData({ ...data, deadline: isoDate });
                            }}
                            className="outline-none w-full "
                          />
                        </div>

                        <p className="text-sm text-gray-400">Optional.</p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 w-full ">
                      <label htmlFor="description">
                        Description <span className="text-red-500">*</span>
                      </label>
                      <div className="flex justify-center items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
                        <textarea
                          onChange={handleChange}
                          value={data.description}
                          name="description"
                          id="description"
                          className="outline-none w-full h-[8rem] resize-none"
                        />
                      </div>
                      <p className="text-sm text-gray-400">
                        Describe the role, responsibilities and requirement.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h1 className="font-semibold mb-3">Required skills</h1>


                <Select
                  options={SKILL_OPTIONS}
                  multi
                  searchable
                  onChange={(values) => setData(prev => ({ ...prev, skills: values.map(e => e.value) }))}
                  dropdownHeight="300px"
                  dropdownPosition="bottom"
                  direction="ltr"
                />
              </div>
            </div>
          </div>
          <div className="bg-white flex gap-4 p-2 ml-auto">
            <div>
              <Button btnType="secondary" text={"Save as draft"} />
            </div>
            <div>
              <Button
                isLoading={btnloading}
                text={
                  <>
                    {" "}
                    <FiSend className="mr-2" /> Publish job
                  </>
                }
              />
            </div>
          </div>
        </form>
        <div className="flex flex-col gap-4 w-[25rem]">
          <div className="flex flex-col gap-4 border border-gray-300 rounded-xl p-4 shadow-sm">
            <div>
              <h1 className="font-bold text-lg">Preview</h1>
              <p className="text-sm text-gray-400">
                How job seekers will see it.
              </p>
            </div>
            <div>
              {data && (
                <PostedJobCard
                  title={data.title}
                  company={company?.name}
                  companyInitials={getInitials(data.title)}
                  logoColor={data.logoColor}
                  location={data.location}
                  salary={getFormattedSalary().replace("NPR","")}
                  type={selectedType || "internship"}
                  skills={data.skills}
                  postedAgo={"Just now"}
                  bookmarked={data.bookmarked}
                />
              )}
            </div>
          </div>
          <div className="flex flex-col gap-4 border border-gray-300 bg-purple-200 rounded-xl p-4 shadow-sm">
            <div className="flex gap-2">
              <span>
                <FaExclamationCircle size={20} color="purple" />
              </span>
              <p className="text-sm text-purple-600">
                Only approved companies can publish jobs. Pending companies will
                see an error here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyPostJob;
