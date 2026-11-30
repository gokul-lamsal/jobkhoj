import React, { useEffect, useState } from "react";
import PostedJobCard from "../../components/helpers/PostedJobCard";
import Button from "../../components/global/Button";
import { Link } from 'react-router-dom';
import { FaRegBookmark } from "react-icons/fa";
import api from "../../components/api/api";
import Loader from "../../components/helpers/Loader";
import { formattedDate, getInitials } from "../../components/helpers/ColorAndBadge";
import { toast } from "react-toastify";


const SeekerSavedJobPage = () => {
  const [savedjobs,setSavedjobs] = useState(null);
  const [loader,setLoader] = useState(true);

  const fetchData = async ()=>{
    try{
      const res = await api.get("/api/bookmarks");
      console.log(res.data.data)
      setSavedjobs(res.data.data);
    }
    catch(err){

    }
    finally{
      setLoader(false);
    }
  }

  useEffect(()=>{
  fetchData();
  },[])

  if(loader){
    return(
      <main className="flex justify-center items-center">
        <Loader />

      </main>
    )
  }
  const handleBookmark = async (id)=>{
    try{
     await api.delete(`/api/bookmarks/jobs/${id}`);
     toast.success("bookmarked removed successfully.")
    }
    catch(err){
     toast.warning("cannot remove bookmarked job.")
    }
    finally{
     fetchData();
    }
  }
  return (
    <main>

      <section className="py-8 ">
        <div className="flex justify-between">
          <div>

            <h1 className="font-bold text-2xl">Saved jobs</h1>
            <p className="text-sm text-gray-400">
              {savedjobs?.length || 0} jobs you have bookmarked. click the bookmark again to remove.
            </p>
          </div>
          <div className="h-10">
            <Link to={`/seeker/browse`}>
              <Button type="button" btnType="secondary" text={"Browse more jobs"} classname={"font-medium bg-white"} />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-5 mt-10 ">

          {savedjobs.map(({job}) => {
            return (
              <PostedJobCard
                key={job.id}
                id={job.id}
                title={job.title}
                company={job.company.name}
                companyInitials={getInitials(job.company.name)}
                logoColor={job.logoColor}
                location={job.location}
                salary={job.salary}
                type={job.type}
                skills={job.skills.split(", ")}
                postedAgo={formattedDate(job.createdAt)}
                onToggleBookmark={()=>handleBookmark(job.id)}
                bookmarked={true}
              />
            );
          })}
          <Link to={`/seeker/browse`} key="save-more-jobs">
            <div className=' py-4 px-5 flex flex-col justify-center items-center gap-2 border-2 border-gray-300  cursor-pointer  min-h-fit h-60 rounded-2xl border-dashed'>
              <FaRegBookmark color="gray" size={30} />
              <div className="text-gray-500 font-bold text-lg">
                Save more jobs
              </div>
              <div className="text-gray-400">
                Tap the bookmark on any job card.
              </div>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default SeekerSavedJobPage;
